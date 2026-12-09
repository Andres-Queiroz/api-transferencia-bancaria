import { Pool, PoolClient } from 'pg';

export interface AccountRepository {
  create(account: any): Promise<any>;
  findById(id: string): Promise<any | null>;
  findByIds(ids: string[]): Promise<any[]>;
  updateBalance(id: string, newBalance: number): Promise<boolean>;
  updateStatus(id: string, status: string): Promise<boolean>;
  exists(id: string): Promise<boolean>;
  getAll(page: number, limit: number): Promise<{ accounts: any[]; total: number }>;
}

export class PostgreSQLAccountRepository implements AccountRepository {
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

  public async create(account: any): Promise<any> {
    const client = await this.getClient();
    
    try {
      await client.query('BEGIN');
      
      const query = `
        INSERT INTO accounts (id, balance, status, created_at)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `;
      
      const values = [
        account.id,
        account.balance?.toString(),
        account.status,
        account.createdAt || new Date()
      ];
      
      const result = await client.query(query, values);
      await client.query('COMMIT');
      
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  public async findById(id: string): Promise<any | null> {
    const client = await this.getClient();
    
    try {
      const query = `
        SELECT id, balance, status, created_at
        FROM accounts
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

  public async findByIds(ids: string[]): Promise<any[]> {
    const client = await this.getClient();
    
    try {
      const query = `
        SELECT id, balance, status, created_at
        FROM accounts
        WHERE id = ANY($1)
      `;
      
      const result = await client.query(query, [ids]);
      return result.rows;
    } finally {
      client.release();
    }
  }

  public async updateBalance(id: string, newBalance: number): Promise<boolean> {
    const client = await this.getClient();
    
    try {
      const query = `
        UPDATE accounts
        SET balance = $1
        WHERE id = $2
        RETURNING id
      `;
      
      const result = await client.query(query, [newBalance.toString(), id]);
      return result.rows.length > 0;
    } finally {
      client.release();
    }
  }

  public async updateStatus(id: string, status: string): Promise<boolean> {
    const client = await this.getClient();
    
    try {
      const query = `
        UPDATE accounts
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

  public async exists(id: string): Promise<boolean> {
    const client = await this.getClient();
    
    try {
      const query = `
        SELECT EXISTS(
          SELECT 1 FROM accounts WHERE id = $1
        ) as exists
      `;
      
      const result = await client.query(query, [id]);
      return result.rows[0].exists;
    } finally {
      client.release();
    }
  }

  public async getAll(page: number, limit: number): Promise<{ accounts: any[]; total: number }> {
    const client = await this.getClient();
    
    try {
      const offset = (page - 1) * limit;
      
      const [totalResult, accountsResult] = await Promise.all([
        client.query('SELECT COUNT(*) as total FROM accounts'),
        client.query(
          `SELECT id, balance, status, created_at 
           FROM accounts 
           ORDER BY created_at DESC 
           LIMIT $1 OFFSET $2`,
          [limit, offset]
        )
      ]);
      
      return {
        accounts: accountsResult.rows,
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
  PostgreSQLAccountRepository
};
