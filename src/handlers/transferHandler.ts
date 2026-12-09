import { Request, Response, NextFunction } from 'express';
import { TransferService, TransferServiceError } from '../services/transferService';
import { AccountNotFoundError, InsufficientFundsError } from '../services/validation/accountValidator';

export class TransferHandler {
  private service: TransferService;

  constructor(service: TransferService) {
    this.service = service;
  }

  public async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { account_from, account_to, amount } = req.body;

      const result = await this.service.createTransfer(account_from, account_to, amount);

      res.status(201).json(result);
    } catch (error) {
      if (error instanceof AccountNotFoundError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message
        });
        return;
      }

      if (error instanceof InsufficientFundsError) {
        res.status(409).json({
          error: 'Conflict',
          message: error.message
        });
        return;
      }

      if (error instanceof TransferServiceError) {
        res.status(400).json({
          error: 'Bad Request',
          message: error.message
        });
        return;
      }

      next(error);
    }
  }

  public async get(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const transfer = await this.service.getTransfer(id);

      res.status(200).json(transfer);
    } catch (error) {
      if (error instanceof TransferServiceError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message
        });
        return;
      }

      next(error);
    }
  }

  public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await this.service.listTransfers(page, limit);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  public async listByAccount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await this.service.listAccountTransfers(id, page, limit);

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof TransferServiceError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message
        });
        return;
      }

      next(error);
    }
  }

  public async export(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 100;
      const startDate = req.query.start_date as string;
      const endDate = req.query.end_date as string;

      const result = await this.service.listTransfers(page, limit);

      res.status(200).json({
        ...result,
        filters: {
          startDate,
          endDate
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

export const transferHandler = (service: TransferService) => new TransferHandler(service);

export default {
  TransferHandler,
  transferHandler
};
