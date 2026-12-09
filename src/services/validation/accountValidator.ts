

export interface AccountValidator {
  accountExists: (accountId: string) => Promise<boolean>;
  accountsExist: (accountIds: string[]) => Promise<boolean>;
  accountHasSufficientBalance: (accountId: string, amount: number) => Promise<boolean>;
}

export class AccountNotFoundError extends Error {
  constructor(accountId: string) {
    super(`Account ${accountId} not found`);
    this.name = 'AccountNotFoundError';
  }
}

export class InsufficientFundsError extends Error {
  constructor(accountId: string, balance: number, amount: number) {
    super(`Insufficient funds in account ${accountId}. Balance: ${balance}, Requested: ${amount}`);
    this.name = 'InsufficientFundsError';
  }
}

export class SameAccountError extends Error {
  constructor(accountId: string) {
    super(`Cannot transfer to the same account ${accountId}`);
    this.name = 'SameAccountError';
  }
}

export class AccountInactiveError extends Error {
  constructor(accountId: string) {
    super(`Account ${accountId} is inactive`);
    this.name = 'AccountInactiveError';
  }
}

export class AccountValidatorService {
  private accounts: Map<string, { balance: number; status: string }> = new Map();

  constructor() {
    this.accounts = new Map();
  }

  public async accountExists(accountId: string): Promise<boolean> {
    return this.accounts.has(accountId);
  }

  public async accountsExist(accountIds: string[]): Promise<boolean> {
    return accountIds.every(id => this.accounts.has(id));
  }

  public async accountHasSufficientBalance(accountId: string, amount: number): Promise<boolean> {
    const account = this.accounts.get(accountId);
    if (!account) {
      return false;
    }
    return account.balance >= amount;
  }

  public getAccount(accountId: string): { balance: number; status: string } | undefined {
    return this.accounts.get(accountId);
  }

  public addAccount(accountId: string, balance: number, status: string = 'ativa'): void {
    this.accounts.set(accountId, { balance, status });
  }

  public setAccountStatus(accountId: string, status: string): void {
    const account = this.accounts.get(accountId);
    if (account) {
      this.accounts.set(accountId, { ...account, status });
    }
  }
}

export const validateAccountExists = (accountId: string, validator: AccountValidatorService): Promise<void> => {
  return new Promise((resolve, reject) => {
    validator.accountExists(accountId)
      .then(exists => {
        if (!exists) {
          reject(new AccountNotFoundError(accountId));
        } else {
          resolve();
        }
      })
      .catch(reject);
  });
};

export const validateAccountsExist = (accountIds: string[], validator: AccountValidatorService): Promise<void> => {
  return new Promise((resolve, reject) => {
    validator.accountsExist(accountIds)
      .then(exists => {
        if (!exists) {
          reject(new AccountNotFoundError('One or more accounts not found'));
        } else {
          resolve();
        }
      })
      .catch(reject);
  });
};

export const validateSufficientFunds = (accountId: string, amount: number, validator: AccountValidatorService): Promise<void> => {
  return new Promise((resolve, reject) => {
    validator.accountHasSufficientBalance(accountId, amount)
      .then(hasFunds => {
        if (!hasFunds) {
          const account = validator.getAccount(accountId);
          reject(new InsufficientFundsError(accountId, account?.balance || 0, amount));
        } else {
          resolve();
        }
      })
      .catch(reject);
  });
};

export const validateDifferentAccounts = (accountFrom: string, accountTo: string): void => {
  if (accountFrom === accountTo) {
    throw new SameAccountError(accountFrom);
  }
};

export default {
  AccountValidatorService,
  validateAccountExists,
  validateAccountsExist,
  validateSufficientFunds,
  validateDifferentAccounts,
  AccountNotFoundError,
  InsufficientFundsError,
  SameAccountError,
  AccountInactiveError
};
