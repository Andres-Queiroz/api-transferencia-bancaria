import { AccountRepository } from '../repositories/accountRepository';

export interface AccountService {
  getBalance(accountId: string): Promise<number>;
  createAccount(accountId: string): Promise<object>;
  transferFunds(fromId: string, toId: string, amount: number): Promise<object>;
}

export class AccountServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AccountServiceError';
  }
}

export class AccountService implements AccountService {
  private repository: AccountRepository;

  constructor(repository: AccountRepository) {
    this.repository = repository;
  }

  public async getBalance(accountId: string): Promise<number> {
    const account = await this.repository.findById(accountId);
    
    if (!account) {
      throw new AccountServiceError(`Account ${accountId} not found`);
    }
    
    return parseFloat(account.balance);
  }

  public async createAccount(accountId: string): Promise<object> {
    const exists = await this.repository.exists(accountId);
    
    if (exists) {
      throw new AccountServiceError(`Account ${accountId} already exists`);
    }
    
    const account = await this.repository.create({
      id: accountId,
      balance: 0,
      status: 'ativa',
      createdAt: new Date().toISOString()
    });
    
    return {
      id: account.id,
      balance: parseFloat(account.balance),
      status: account.status,
      createdAt: account.created_at
    };
  }

  public async transferFunds(fromId: string, toId: string, amount: number): Promise<object> {
    const fromAccount = await this.repository.findById(fromId);
    const toAccount = await this.repository.findById(toId);
    
    if (!fromAccount) {
      throw new AccountServiceError(`Account ${fromId} not found`);
    }
    
    if (!toAccount) {
      throw new AccountServiceError(`Account ${toId} not found`);
    }
    
    const fromBalance = parseFloat(fromAccount.balance);
    const toBalance = parseFloat(toAccount.balance);
    
    if (fromId === toId) {
      throw new AccountServiceError('Cannot transfer to the same account');
    }
    
    if (fromBalance < amount) {
      throw new AccountServiceError(`Insufficient funds in account ${fromId}`);
    }
    
    if (fromAccount.status.toLowerCase() !== 'ativa') {
      throw new AccountServiceError(`Account ${fromId} is inactive`);
    }
    
    if (toAccount.status.toLowerCase() !== 'ativa') {
      throw new AccountServiceError(`Account ${toId} is inactive`);
    }
    
    const newFromBalance = fromBalance - amount;
    const newToBalance = toBalance + amount;
    
    await Promise.all([
      this.repository.updateBalance(fromId, newFromBalance),
      this.repository.updateBalance(toId, newToBalance)
    ]);
    
    return {
      success: true,
      message: `Transfer of ${amount} from ${fromId} to ${toId} completed`,
      from: {
        id: fromId,
        balance: newFromBalance
      },
      to: {
        id: toId,
        balance: newToBalance
      }
    };
  }

  public async updateStatus(accountId: string, status: string): Promise<boolean> {
    const exists = await this.repository.exists(accountId);
    
    if (!exists) {
      throw new AccountServiceError(`Account ${accountId} not found`);
    }
    
    return this.repository.updateStatus(accountId, status);
  }
}

export default {
  AccountService,
  AccountServiceError
};
