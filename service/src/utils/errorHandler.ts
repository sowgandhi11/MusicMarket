import { Request, Response, NextFunction } from 'express';

class HttpError extends Error {
  public status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const errorHandler = (err: HttpError, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500; 
  const message = err.message || 'Internal Server Error';
  const timestamp = new Date().toISOString(); 

  res.status(status).json({
    status,
    message,
    timestamp,
  });
};

export { HttpError, errorHandler };
