import { HistoryRepository } from '../repositories/historyRepository';
import { TransferRepository } from '../repositories/transferRepository';
import { AccountRepository } from '../repositories/accountRepository';

export interface HistoryService {
  getAccountHistory(accountId: string, startDate?: string, endDate?: string): Promise<object>;
  getTransferHistory(transferId: string): Promise<object>;
  listHistory(page: number, limit: number): Promise<object>;
  exportHistory(startDate?: string, endDate?: string): Promise<object>;
}

export class HistoryServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'HistoryServiceError';
  }
}

export class HistoryService implements HistoryService {
  private historyRepository: HistoryRepository;
  private transferRepository: TransferRepository;
  private accountRepository: AccountRepository;

  constructor(
    historyRepository: HistoryRepository,
    transferRepository: TransferRepository,
    accountRepository: AccountRepository
  ) {
    this.historyRepository = historyRepository;
    this.transferRepository = transferRepository;
    this.accountRepository = accountRepository;
  }

  public async getAccountHistory(accountId: string, startDate?: string, endDate?: string): Promise<object> {
    const exists = await this.accountRepository.exists(accountId);
    
    if (!exists) {
      throw new HistoryServiceError(`Account ${accountId} not found`);
    }

    const histories = await this.historyRepository.findByAccount(accountId, startDate, endDate);

    return {
      accountId,
      histories: histories.map(h => ({
        id: h.id,
        accountId: h.account_id,
        transferId: h.transfer_id,
        type: h.type,
        amount: parseFloat(h.amount),
        createdAt: h.created_at,
        transfer: h.transfer_id ? {
          id: h.transfer_id,
          accountFrom: h.account_from,
          accountTo: h.account_to
        } : null
      })),
      period: {
        startDate,
        endDate
      }
    };
  }

  public async getTransferHistory(transferId: string): Promise<object> {
    const transfer = await this.transferRepository.findById(transferId);
    
    if (!transfer) {
      throw new HistoryServiceError(`Transfer ${transferId} not found`);
    }

    const histories = await this.historyRepository.findByTransfer(transferId);

    return {
      transferId,
      transfer: {
        id: transfer.id,
        accountFrom: transfer.account_from,
        accountTo: transfer.account_to,
        amount: parseFloat(transfer.amount),
        status: transfer.status,
        createdAt: transfer.created_at
      },
      histories: histories.map(h => ({
        id: h.id,
        accountId: h.account_id,
        type: h.type,
        amount: parseFloat(h.amount),
        createdAt: h.created_at
      }))
    };
  }

  public async listHistory(page: number, limit: number): Promise<object> {
    const { histories, total } = await this.historyRepository.getAll(page, limit);

    return {
      histories: histories.map(h => ({
        id: h.id,
        accountId: h.account_id,
        transferId: h.transfer_id,
        type: h.type,
        amount: parseFloat(h.amount),
        createdAt: h.created_at,
        transfer: h.transfer_id ? {
          id: h.transfer_id,
          accountFrom: h.account_from,
          accountTo: h.account_to
        } : null
      })),
      pagination: {
        page,
        limit,
        total
      }
    };
  }

  public async exportHistory(startDate?: string, endDate?: string): Promise<object> {
    const histories = await this.historyRepository.findByAccount('%', startDate, endDate);
    
    const exportData = histories.map(h => ({
      historyId: h.id,
      accountId: h.account_id,
      transferId: h.transfer_id,
      type: h.type,
      amount: parseFloat(h.amount),
      createdAt: h.created_at,
      transferAccountFrom: h.account_from,
      transferAccountTo: h.account_to
    }));

    return {
      export: {
        startDate,
        endDate,
        totalRecords: exportData.length,
        records: exportData
      }
    };
  }
}

export default {
  HistoryService,
  HistoryServiceError
};
