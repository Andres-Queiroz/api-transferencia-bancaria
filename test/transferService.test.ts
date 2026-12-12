import { TransferService, TransferServiceError } from '../src/services/transferService';
import { AccountNotFoundError, InsufficientFundsError } from '../src/services/validation/accountValidator';

describe('TransferService', () => {
  const executeTransfer = jest.fn();
  const transferRepository: any = {
    executeTransfer,
    findById: jest.fn(),
    findByAccount: jest.fn(),
    getAll: jest.fn()
  };
  const accountRepository: any = { findById: jest.fn() };
  let service: TransferService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new TransferService(transferRepository, accountRepository);
  });

  it('creates a transfer through the atomic repository operation', async () => {
    executeTransfer.mockResolvedValue({
      transfer: {
        id: 'transfer-1', account_from: 'account-1', account_to: 'account-2',
        amount: '12.50', status: 'aprovada', created_at: new Date('2026-01-01T00:00:00Z')
      },
      balances: {
        from: { id: 'account-1', balance: 87.5 },
        to: { id: 'account-2', balance: 112.5 }
      }
    });

    const result: any = await service.createTransfer('account-1', 'account-2', 12.5);

    expect(executeTransfer).toHaveBeenCalledWith('account-1', 'account-2', 12.5, expect.any(String));
    expect(result.success).toBe(true);
    expect(result.transfer.amount).toBe(12.5);
    expect(result.balances.from.balance).toBe(87.5);
  });

  it('maps missing source account to AccountNotFoundError', async () => {
    executeTransfer.mockRejectedValue({ code: 'ACCOUNT_FROM_NOT_FOUND', message: 'missing source' });
    await expect(service.createTransfer('missing', 'account-2', 5)).rejects.toBeInstanceOf(AccountNotFoundError);
  });

  it('maps insufficient funds to InsufficientFundsError', async () => {
    executeTransfer.mockRejectedValue({ code: 'INSUFFICIENT_FUNDS', message: 'not enough' });
    await expect(service.createTransfer('account-1', 'account-2', 500)).rejects.toBeInstanceOf(InsufficientFundsError);
  });

  it('maps invalid same-account request to TransferServiceError', async () => {
    executeTransfer.mockRejectedValue({ code: 'SAME_ACCOUNT', message: 'same account' });
    await expect(service.createTransfer('account-1', 'account-1', 5)).rejects.toBeInstanceOf(TransferServiceError);
  });

  it('maps inactive destination account to TransferServiceError', async () => {
    executeTransfer.mockRejectedValue({ code: 'ACCOUNT_TO_INACTIVE', message: 'inactive destination' });
    await expect(service.createTransfer('account-1', 'account-2', 5)).rejects.toBeInstanceOf(TransferServiceError);
  });
});
