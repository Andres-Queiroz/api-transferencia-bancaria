import { TransferRepository } from '../repositories/transferRepository';
import { AccountRepository } from '../repositories/accountRepository';
import { AccountNotFoundError, InsufficientFundsError, validateDifferentAccounts } from '../services/validation/accountValidator';

export interface TransferService {
  createTransfer(accountFrom: string, accountTo: string, amount: number): Promise<object>;
  getTransfer(transferId: string): Promise<object>;
  listTransfers(page: number, limit: number): Promise<object>;
  listAccountTransfers(accountId: string, page: number, limit: number): Promise<object>;
}

export class TransferServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TransferServiceError';
  }
}

export class TransferService implements TransferService {
  private transferRepository: TransferRepository;
  private accountRepository: AccountRepository;

  constructor(
    transferRepository: TransferRepository,
    accountRepository: AccountRepository
  ) {
    this.transferRepository = transferRepository;
    this.accountRepository = accountRepository;
  }

  public async createTransfer(accountFrom: string, accountTo: string, amount: number): Promise<object> {
    validateDifferentAccounts(accountFrom, accountTo);

    const fromAccount = await this.accountRepository.findById(accountFrom);
    const toAccount = await this.accountRepository.findById(accountTo);

    if (!fromAccount) {
      throw new AccountNotFoundError(accountFrom);
    }

    if (!toAccount) {
      throw new AccountNotFoundError(accountTo);
    }

    const fromBalance = parseFloat(fromAccount.balance);
    
    if (fromBalance < amount) {
      throw new InsufficientFundsError(accountFrom, fromBalance, amount);
    }

    if (fromAccount.status.toLowerCase() !== 'ativa') {
      throw new TransferServiceError(`Account ${accountFrom} is inactive`);
    }

    if (toAccount.status.toLowerCase() !== 'ativa') {
      throw new TransferServiceError(`Account ${accountTo} is inactive`);
    }

    const transfer = await this.transferRepository.create({
      id: crypto.randomUUID(),
      accountFrom,
      accountTo,
      amount,
      status: 'aprovada',
      createdAt: new Date().toISOString()
    });

    const newFromBalance = fromBalance - amount;
    await this.accountRepository.updateBalance(accountFrom, newFromBalance);

    const toBalance = parseFloat(toAccount.balance);
    const newToBalance = toBalance + amount;
    await this.accountRepository.updateBalance(accountTo, newToBalance);

    return {
      success: true,
      message: 'Transfer completed successfully',
      transfer: {
        id: transfer.id,
        accountFrom: transfer.account_from,
        accountTo: transfer.account_to,
        amount: parseFloat(transfer.amount),
        status: transfer.status,
        createdAt: transfer.created_at
      },
      balances: {
        from: {
          id: accountFrom,
          balance: newFromBalance
        },
        to: {
          id: accountTo,
          balance: newToBalance
        }
      }
    };
  }

  public async getTransfer(transferId: string): Promise<object> {
    const transfer = await this.transferRepository.findById(transferId);

    if (!transfer) {
      throw new TransferServiceError(`Transfer ${transferId} not found`);
    }

    return {
      id: transfer.id,
      accountFrom: transfer.account_from,
      accountTo: transfer.account_to,
      amount: parseFloat(transfer.amount),
      status: transfer.status,
      createdAt: transfer.created_at
    };
  }

  public async listTransfers(page: number, limit: number): Promise<object> {
    const { transfers, total } = await this.transferRepository.getAll(page, limit);

    return {
      transfers: transfers.map(t => ({
        id: t.id,
        accountFrom: t.account_from,
        accountTo: t.account_to,
        amount: parseFloat(t.amount),
        status: t.status,
        createdAt: t.created_at
      })),
      pagination: {
        page,
        limit,
        total
      }
    };
  }

  public async listAccountTransfers(accountId: string, page: number, limit: number): Promise<object> {
    const { transfers, total } = await this.transferRepository.findByAccount(accountId, page, limit);

    return {
      accountId,
      transfers: transfers.map(t => ({
        id: t.id,
        accountFrom: t.account_from,
        accountTo: t.account_to,
        amount: parseFloat(t.amount),
        status: t.status,
        createdAt: t.created_at
      })),
      pagination: {
        page,
        limit,
        total
      }
    };
  }

  public async updateTransferStatus(transferId: string, status: string): Promise<boolean> {
    const exists = await this.transferRepository.findById(transferId);
    
    if (!exists) {
      throw new TransferServiceError(`Transfer ${transferId} not found`);
    }
    
    return this.transferRepository.updateStatus(transferId, status);
  }
}

export default {
  TransferService,
  TransferServiceError
};
