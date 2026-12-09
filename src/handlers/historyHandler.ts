import { Request, Response, NextFunction } from 'express';
import { HistoryService, HistoryServiceError } from '../services/historyService';

export class HistoryHandler {
  private service: HistoryService;

  constructor(service: HistoryService) {
    this.service = service;
  }

  public async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const startDate = req.query.start_date as string;
      const endDate = req.query.end_date as string;

      const result = await this.service.getAccountHistory(id, startDate, endDate);

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof HistoryServiceError) {
        res.status(404).json({
          error: 'Not Found',
          message: error.message
        });
        return;
      }

      next(error);
    }
  }

  public async listByTransfer(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const result = await this.service.getTransferHistory(id);

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof HistoryServiceError) {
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
      const startDate = req.query.start_date as string;
      const endDate = req.query.end_date as string;

      const result = await this.service.exportHistory(startDate, endDate);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

export const historyHandler = (service: HistoryService) => new HistoryHandler(service);

export default {
  HistoryHandler,
  historyHandler
};
