import type { Response } from 'hyper-express';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T | null;
  message: string;
  timestamp: string;
  errors?: unknown;
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
): void {
  const payload: ApiResponse<T> = {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(payload);
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  errors?: unknown,
): void {
  const payload: ApiResponse<null> = {
    success: false,
    data: null,
    message,
    timestamp: new Date().toISOString(),
    ...(errors !== undefined ? { errors } : {}),
  };

  res.status(statusCode).json(payload);
}
