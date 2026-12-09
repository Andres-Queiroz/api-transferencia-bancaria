export interface Transfer {
  id: string;
  accountFrom: string;
  accountTo: string;
  amount: number;
  status: string;
  createdAt: string;
}

export interface TransferInput {
  id?: string;
  accountFrom: string;
  accountTo: string;
  amount: number;
  status?: string;
  createdAt?: string;
}

export const createTransfer = (input: TransferInput): Transfer => {
  const now = input.createdAt || new Date().toISOString();
  
  return {
    id: input.id || crypto.randomUUID(),
    accountFrom: input.accountFrom,
    accountTo: input.accountTo,
    amount: input.amount,
    status: input.status ?? 'aprovada',
    createdAt: now
  };
};

export const updateStatus = (transfer: Transfer, status: string): Transfer => {
  return {
    ...transfer,
    status
  };
};

export const getStatus = (transfer: Transfer): string => {
  return transfer.status.toLowerCase();
};

export const isPending = (transfer: Transfer): boolean => {
  return transfer.status.toLowerCase() === 'pendente';
};

export const isApproved = (transfer: Transfer): boolean => {
  return transfer.status.toLowerCase() === 'aprovada';
};

export const isRejected = (transfer: Transfer): boolean => {
  return transfer.status.toLowerCase() === 'rejeitada';
};

export default {
  createTransfer,
  updateStatus,
  getStatus,
  isPending,
  isApproved,
  isRejected
};
