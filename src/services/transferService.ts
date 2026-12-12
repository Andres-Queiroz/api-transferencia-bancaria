import { TransferRepository } from '../repositories/transferRepository';
import { AccountRepository } from '../repositories/accountRepository';
import { AccountNotFoundError, InsufficientFundsError } from '../services/validation/accountValidator';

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

  constructor(
    transferRepository: TransferRepository,
    _accountRepository: AccountRepository
  ) {
    this.transferRepository = transferRepository;
  }

  public async createTransfer(accountFrom: string, accountTo: string, amount: number): Promise<object> {
    const transferId = crypto.randomUUID();
    let result: any;
    try {
      result = await this.transferRepository.executeTransfer(accountFrom, accountTo, amount, transferId);
    } catch (error: any) {
      switch (error?.code) {
        case 'ACCOUNT_FROM_NOT_FOUND':
          throw new AccountNotFoundError(accountFrom);
        case 'ACCOUNT_TO_NOT_FOUND':
          throw new AccountNotFoundError(accountTo);
        case 'INSUFFICIENT_FUNDS':
          throw new InsufficientFundsError(accountFrom, Number(error.balance ?? 0), amount);
        case 'SAME_ACCOUNT':
        case 'INVALID_AMOUNT':
        case 'ACCOUNT_FROM_INACTIVE':
        case 'ACCOUNT_TO_INACTIVE':
          throw new TransferServiceError(error.message);
        default:
          throw error;
      }
    }

    const transfer = result.transfer;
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
      balances: result.balances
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
