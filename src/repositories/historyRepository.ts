import { Pool, PoolClient } from 'pg';

export interface HistoryRepository {
  create(history: any): Promise<any>;
  findByAccount(accountId: string, startDate?: string, endDate?: string): Promise<any[]>;
  findByTransfer(transferId: string): Promise<any[]>;
  getAll(page: number, limit: number): Promise<{ histories: any[]; total: number }>;
  exportAll(startDate?: string, endDate?: string): Promise<any[]>;
}

export class PostgreSQLHistoryRepository implements HistoryRepository {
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

  public async create(history: any): Promise<any> {
    const client = await this.getClient();

    try {
      const query = `
        INSERT INTO histories (id, account_id, transfer_id, type, amount, created_at)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `;

      const values = [
        history.id,
        history.accountId,
        history.transferId || null,
        history.type,
        history.amount?.toString(),
        history.createdAt || new Date()
      ];

      const result = await client.query(query, values);
      return result.rows[0];
    } finally {
      client.release();
    }
  }

  public async findByAccount(accountId: string, startDate?: string, endDate?: string): Promise<any[]> {
    const client = await this.getClient();

    try {
      let query = `
        SELECT h.id, h.account_id, h.transfer_id, h.type, h.amount, h.created_at,
               t.account_from, t.account_to
        FROM histories h
        LEFT JOIN transfers t ON h.transfer_id = t.id
        WHERE h.account_id = $1
      `;
      const params: any[] = [accountId];
      let paramIndex = 2;

      if (startDate) {
        query += ` AND h.created_at >= $${paramIndex}`;
        params.push(startDate);
        paramIndex++;
      }

      if (endDate) {
        query += ` AND h.created_at <= $${paramIndex}`;
        params.push(endDate);
      }

      query += ` ORDER BY h.created_at DESC`;

      const result = await client.query(query, params);
      return result.rows;
    } finally {
      client.release();
    }
  }

  public async findByTransfer(transferId: string): Promise<any[]> {
    const client = await this.getClient();

    try {
      const query = `
        SELECT h.id, h.account_id, h.transfer_id, h.type, h.amount, h.created_at,
               t.account_from, t.account_to
        FROM histories h
        LEFT JOIN transfers t ON h.transfer_id = t.id
        WHERE h.transfer_id = $1
      `;

      const result = await client.query(query, [transferId]);
      return result.rows;
    } finally {
      client.release();
    }
  }

  public async exportAll(startDate?: string, endDate?: string): Promise<any[]> {
    const client = await this.getClient();
    try {
      let query = `
        SELECT h.id, h.account_id, h.transfer_id, h.type, h.amount, h.created_at,
               t.account_from, t.account_to
        FROM histories h
        LEFT JOIN transfers t ON h.transfer_id = t.id
        WHERE 1 = 1
      `;
      const params: any[] = [];
      if (startDate) {
        params.push(startDate.length === 10 ? `${startDate}T00:00:00.000Z` : startDate);
        query += ` AND h.created_at >= $${params.length}`;
      }
      if (endDate) {
        // Inclusive calendar date when supplied as YYYY-MM-DD.
        params.push(endDate.length === 10 ? `${endDate}T23:59:59.999Z` : endDate);
        query += ` AND h.created_at <= $${params.length}`;
      }
      query += ' ORDER BY h.created_at DESC';
      const result = await client.query(query, params);
      return result.rows;
    } finally {
      client.release();
    }
  }

  public async getAll(page: number, limit: number): Promise<{ histories: any[]; total: number }> {
    const client = await this.getClient();

    try {
      const offset = (page - 1) * limit;

      const [totalResult, historiesResult] = await Promise.all([
        client.query('SELECT COUNT(*) as total FROM histories'),
        client.query(
          `SELECT h.id, h.account_id, h.transfer_id, h.type, h.amount, h.created_at,
                  t.account_from, t.account_to
           FROM histories h
           LEFT JOIN transfers t ON h.transfer_id = t.id
           ORDER BY h.created_at DESC
           LIMIT $1 OFFSET $2`,
          [limit, offset]
        )
      ]);

      return {
        histories: historiesResult.rows,
        total: parseInt(totalResult.rows[0].total, 10)
      };
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default {
  PostgreSQLHistoryRepository
};
