import { Request, Response, NextFunction } from 'express';

export interface ValidationErrors {
  [key: string]: string[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationErrors;
}

export class ValidationError extends Error {
  constructor(public errors: ValidationErrors) {
    super('Validation failed');
    this.name = 'ValidationError';
  }
}

export const validateTransferRequest = (req: Request, res: Response, next: NextFunction): void => {
  const { account_from, account_to, amount } = req.body;
  const errors: ValidationErrors = {};

  if (!account_from) {
    errors.account_from = ['Account source is required'];
  }

  if (!account_to) {
    errors.account_to = ['Account destination is required'];
  }

  if (!amount) {
    errors.amount = ['Amount is required'];
  } else if (typeof amount !== 'number') {
    errors.amount = ['Amount must be a number'];
  } else if (amount <= 0) {
    errors.amount = ['Amount must be greater than zero'];
  } else if (amount > 9999999999999999.99) {
    errors.amount = ['Amount exceeds maximum limit'];
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      error: 'Validation Failed',
      message: 'Please check the errors below',
      errors
    });
    return;
  }

  next();
};

export const validateAccountId = (req: Request, res: Response, next: NextFunction): void => {
  const { id } = req.params;
  const errors: ValidationErrors = {};

  if (!id) {
    errors.id = ['Account ID is required'];
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      error: 'Validation Failed',
      message: 'Please check the errors below',
      errors
    });
    return;
  }

  next();
};

export const validatePagination = (req: Request, res: Response, next: NextFunction): void => {
  const { page = '1', limit = '10' } = req.query;
  const errors: ValidationErrors = {};

  const pageNum = parseInt(page as string, 10);
  const limitNum = parseInt(limit as string, 10);

  if (isNaN(pageNum) || pageNum < 1) {
    errors.page = ['Page must be a positive integer'];
  }

  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    errors.limit = ['Limit must be between 1 and 100'];
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      error: 'Validation Failed',
      message: 'Please check the errors below',
      errors
    });
    return;
  }

  req.query.page = pageNum.toString();
  req.query.limit = limitNum.toString();
  next();
};

export default {
  validateTransferRequest,
  validateAccountId,
  validatePagination
};
