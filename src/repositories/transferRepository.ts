import { Pool, PoolClient } from 'pg';

export interface TransferRepository {
  create(transfer: any): Promise<any>;
  executeTransfer(accountFrom: string, accountTo: string, amount: number, transferId: string): Promise<any>;
  findById(id: string): Promise<any | null>;
  findByAccount(accountId: string, page: number, limit: number): Promise<{ transfers: any[]; total: number }>;
  getAll(page: number, limit: number): Promise<{ transfers: any[]; total: number }>;
  updateStatus(id: string, status: string): Promise<boolean>;
}

export class PostgreSQLTransferRepository implements TransferRepository {
  private pool: Pool;

  constructor(connectionString: string) {
    const url = new URL(connectionString);
    const password = url.password || undefined;

    this.pool = new Pool({
      host: url.hostname,
      port: parseInt(url.port, 10) || 5432,
      database: url.pathname.replace('/', ''),
      user: url.username,
      password: password,
      max: 10,
      idleTimeoutMillis: 30000
    });
  }

  private async getClient(): Promise<PoolClient> {
    return this.pool.connect();
  }

  public async executeTransfer(accountFrom: string, accountTo: string, amount: number, transferId: string): Promise<any> {
    const client = await this.getClient();
    try {
      await client.query('BEGIN');

      if (accountFrom === accountTo) {
        const error: any = new Error('Cannot transfer to the same account');
        error.code = 'SAME_ACCOUNT';
        throw error;
      }
      if (!Number.isFinite(amount) || amount <= 0 || Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-8) {
        const error: any = new Error('Transfer amount must be positive and have at most two decimal places');
        error.code = 'INVALID_AMOUNT';
        throw error;
      }

      // Lock both accounts in a deterministic order to prevent race conditions/deadlocks.
      const accountsResult = await client.query(
        `SELECT id, balance, status FROM accounts WHERE id = ANY($1::text[]) ORDER BY id FOR UPDATE`,
        [[accountFrom, accountTo]]
      );
      const accounts = new Map(accountsResult.rows.map((row: any) => [row.id, row]));
      const from = accounts.get(accountFrom) as any;
      const to = accounts.get(accountTo) as any;

      if (!from) {
        const error: any = new Error(`Account ${accountFrom} not found`);
        error.code = 'ACCOUNT_FROM_NOT_FOUND';
        throw error;
      }
      if (!to) {
        const error: any = new Error(`Account ${accountTo} not found`);
        error.code = 'ACCOUNT_TO_NOT_FOUND';
        throw error;
      }
      if (String(from.status).toLowerCase() !== 'ativa') {
        const error: any = new Error(`Account ${accountFrom} is inactive`);
        error.code = 'ACCOUNT_FROM_INACTIVE';
        throw error;
      }
      if (String(to.status).toLowerCase() !== 'ativa') {
        const error: any = new Error(`Account ${accountTo} is inactive`);
        error.code = 'ACCOUNT_TO_INACTIVE';
        throw error;
      }

      const fromBalance = Math.round(Number(from.balance) * 100);
      const toBalance = Math.round(Number(to.balance) * 100);
      const amountCents = Math.round(amount * 100);
      if (fromBalance < amountCents) {
        const error: any = new Error(`Insufficient funds in account ${accountFrom}`);
        error.code = 'INSUFFICIENT_FUNDS';
        error.balance = fromBalance / 100;
        throw error;
      }

      const nextFrom = (fromBalance - amountCents) / 100;
      const nextTo = (toBalance + amountCents) / 100;
      const now = new Date();

      await client.query('UPDATE accounts SET balance = $1 WHERE id = $2', [nextFrom.toFixed(2), accountFrom]);
      await client.query('UPDATE accounts SET balance = $1 WHERE id = $2', [nextTo.toFixed(2), accountTo]);

      const transferResult = await client.query(
        `INSERT INTO transfers (id, account_from, account_to, amount, status, created_at)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [transferId, accountFrom, accountTo, amount.toFixed(2), 'aprovada', now]
      );

      await client.query(
        `INSERT INTO histories (id, account_id, transfer_id, type, amount, created_at)
         VALUES ($1, $2, $3, $4, $5, $6), ($7, $8, $9, $10, $11, $12)`,
        [crypto.randomUUID(), accountFrom, transferId, 'debito', amount.toFixed(2), now,
         crypto.randomUUID(), accountTo, transferId, 'credito', amount.toFixed(2), now]
      );

      await client.query('COMMIT');
      return {
        transfer: transferResult.rows[0],
        balances: { from: { id: accountFrom, balance: nextFrom }, to: { id: accountTo, balance: nextTo } }
      };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  public async create(transfer: any): Promise<any> {
    const client = await this.getClient();

    try {
      const query = `
        INSERT INTO transfers (id, account_from, account_to, amount, status, created_at)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `;

      const values = [
        transfer.id,
        transfer.accountFrom,
        transfer.accountTo,
        transfer.amount?.toString(),
        transfer.status,
        transfer.createdAt || new Date()
      ];

      const result = await client.query(query, values);
      return result.rows[0];
    } finally {
      client.release();
    }
  }

  public async findById(id: string): Promise<any | null> {
    const client = await this.getClient();

    try {
      const query = `
        SELECT id, account_from, account_to, amount, status, created_at
        FROM transfers
        WHERE id = $1
      `;

      const result = await client.query(query, [id]);

      if (result.rows.length === 0) {
        return null;
      }

      return result.rows[0];
    } finally {
      client.release();
    }
  }

  public async findByAccount(accountId: string, page: number, limit: number): Promise<{ transfers: any[]; total: number }> {
    const client = await this.getClient();

    try {
      const offset = (page - 1) * limit;

      const [totalResult, transfersResult] = await Promise.all([
        client.query(
          'SELECT COUNT(*) as total FROM transfers WHERE account_from = $1 OR account_to = $1',
          [accountId]
        ),
        client.query(
          `SELECT id, account_from, account_to, amount, status, created_at
           FROM transfers
           WHERE account_from = $1 OR account_to = $1
           ORDER BY created_at DESC
           LIMIT $2 OFFSET $3`,
          [accountId, limit, offset]
        )
      ]);

      return {
        transfers: transfersResult.rows,
        total: parseInt(totalResult.rows[0].total, 10)
      };
    } finally {
      client.release();
    }
  }

  public async getAll(page: number, limit: number): Promise<{ transfers: any[]; total: number }> {
    const client = await this.getClient();

    try {
      const offset = (page - 1) * limit;

      const [totalResult, transfersResult] = await Promise.all([
        client.query('SELECT COUNT(*) as total FROM transfers'),
        client.query(
          `SELECT id, account_from, account_to, amount, status, created_at
           FROM transfers
           ORDER BY created_at DESC
           LIMIT $1 OFFSET $2`,
          [limit, offset]
        )
      ]);

      return {
        transfers: transfersResult.rows,
        total: parseInt(totalResult.rows[0].total, 10)
      };
    } finally {
      client.release();
    }
  }

  public async updateStatus(id: string, status: string): Promise<boolean> {
    const client = await this.getClient();

    try {
      const query = `
        UPDATE transfers
        SET status = $1
        WHERE id = $2
        RETURNING id
      `;

      const result = await client.query(query, [status, id]);
      return result.rows.length > 0;
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default {
  PostgreSQLTransferRepository
};
