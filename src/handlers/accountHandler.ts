import { Request, Response, NextFunction } from 'express';
import { AccountService, AccountServiceError } from '../services/accountService';
import { AccountNotFoundError } from '../services/validation/accountValidator';

export class AccountHandler {
  private service: AccountService;

  constructor(service: AccountService) {
    this.service = service;
  }

  public async getBalance(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const balance = await this.service.getBalance(id);
      
      res.status(200).json({
        accountId: id,
        balance,
        currency: 'BRL'
      });
    } catch (error) {
      if (error instanceof AccountNotFoundError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message
        });
        return;
      }
      
      if (error instanceof AccountServiceError) {
        const notFound = error.message.toLowerCase().includes('not found');
        res.status(notFound ? 404 : 400).json({
          error: notFound ? 'Not Found' : 'Bad Request',
          message: error.message
        });
        return;
      }
      
      next(error);
    }
  }

  public async createAccount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.body;
      
      if (!id) {
        res.status(400).json({
          error: 'Bad Request',
          message: 'Account ID is required in request body'
        });
        return;
      }
      
      const account = await this.service.createAccount(id);
      
      res.status(201).json({
        message: 'Account created successfully',
        account
      });
    } catch (error) {
      if (error instanceof AccountServiceError) {
        res.status(409).json({
          error: 'Conflict',
          message: error.message
        });
        return;
      }
      
      next(error);
    }
  }

  public async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const updated = await this.service.updateStatus(id, status);
      
      if (updated) {
        res.status(200).json({
          message: `Account ${id} status updated to ${status}`,
          accountId: id,
          status
        });
      } else {
        res.status(404).json({
          error: 'Not Found',
          message: `Account ${id} not found`
        });
      }
    } catch (error) {
      if (error instanceof AccountServiceError) {
        const notFound = error.message.toLowerCase().includes('not found');
        res.status(notFound ? 404 : 400).json({
          error: notFound ? 'Not Found' : 'Bad Request',
          message: error.message
        });
        return;
      }
      
      next(error);
    }
  }
}

export const accountHandler = (service: AccountService) => new AccountHandler(service);

export default {
  AccountHandler,
  accountHandler
};
