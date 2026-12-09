export interface History {
  id: string;
  accountId: string;
  transferId?: string;
  type: string;
  amount: number;
  createdAt: string;
}

export interface HistoryInput {
  id?: string;
  accountId: string;
  transferId?: string;
  type: string;
  amount: number;
  createdAt?: string;
}

export const createHistory = (input: HistoryInput): History => {
  const now = input.createdAt || new Date().toISOString();
  
  return {
    id: input.id || crypto.randomUUID(),
    accountId: input.accountId,
    transferId: input.transferId,
    type: input.type,
    amount: input.amount,
    createdAt: now
  };
};

export const getType = (history: History): string => {
  return history.type.toLowerCase();
};

export const isCredit = (history: History): boolean => {
  return history.type.toLowerCase() === 'credito';
};

export const isDebit = (history: History): boolean => {
  return history.type.toLowerCase() === 'debito';
};

export default {
  createHistory,
  getType,
  isCredit,
  isDebit
};
