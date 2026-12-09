import { Request, Response, NextFunction } from 'express';

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
  timestamp: string;
}

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  const timestamp = new Date().toISOString();
  
  console.error(`[${timestamp}] Error:`, error.message, error.stack);

  if (res.headersSent) {
    next(error);
    return;
  }

  if (error.name === 'JsonWebTokenError') {
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid token format',
      timestamp
    });
    return;
  }

  if (error.name === 'TokenExpiredError') {
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Token has expired',
      timestamp
    });
    return;
  }

  if ((error as any).code === '23503') {
    res.status(400).json({
      error: 'Bad Request',
      message: 'Reference violation - related record does not exist',
      timestamp
    });
    return;
  }

  if ((error as any).code === '23505') {
    res.status(409).json({
      error: 'Conflict',
      message: 'Record already exists',
      timestamp
    });
    return;
  }

  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' 
      ? 'An unexpected error occurred' 
      : error.message,
    stack: process.env.NODE_ENV === 'production' ? undefined : error.stack,
    timestamp
  });
};

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
    timestamp: new Date().toISOString()
  });
};

export default { errorHandler, notFoundHandler };
