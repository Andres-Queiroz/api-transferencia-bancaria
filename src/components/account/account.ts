export interface Account {
  id: string;
  balance: number;
  status: string;
  createdAt: string;
}

export interface AccountInput {
  id?: string;
  balance?: number;
  status?: string;
}

export const createAccount = (input: AccountInput): Account => {
  const now = new Date().toISOString();
  
  return {
    id: input.id || crypto.randomUUID(),
    balance: input.balance ?? 0,
    status: input.status ?? 'ativa',
    createdAt: now
  };
};

export const updateBalance = (account: Account, newBalance: number): Account => {
  return {
    ...account,
    balance: newBalance
  };
};

export const updateStatus = (account: Account, status: string): Account => {
  return {
    ...account,
    status
  };
};

export const isInactive = (account: Account): boolean => {
  return account.status.toLowerCase() === 'inativa';
};

export const isActive = (account: Account): boolean => {
  return account.status.toLowerCase() === 'ativa';
};

export default {
  createAccount,
  updateBalance,
  updateStatus,
  isInactive,
  isActive
};
