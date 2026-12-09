import { Pool, PoolClient } from 'pg';

export interface TransferRepository {
  create(transfer: any): Promise<any>;
  findById(id: string): Promise<any | null>;
  findByAccount(accountId: string, page: number, limit: number): Promise<{ transfers: any[]; total: number }>;
  getAll(page: number, limit: number): Promise<{ transfers: any[]; total: number }>;
  updateStatus(id: string, status: string): Promise<boolean>;
}

export class PostgreSQLTransferRepository implements TransferRepository {
  private pool: Pool;

  constructor(connectionString: string) {
    this.pool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000
    });
  }

  private async getClient(): Promise<PoolClient> {
    return this.pool.connect();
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
