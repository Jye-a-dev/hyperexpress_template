import type { GlobalErrorHandler, GlobalNotFoundHandler } from 'hyper-express';
import { ZodError } from 'zod';
import { AppError } from '@/common/errors/app-error';
import { sendError } from '@/common/utils/api-response';
import { logger } from '@/common/utils/logger';
import { env } from '@/config/env';

export const notFoundHandler: GlobalNotFoundHandler = (req, res) => {
  sendError(res, `Route ${req.method} ${req.path} not found`, 404);
};

export const globalErrorHandler: GlobalErrorHandler = (req, res, error) => {
  const requestId = typeof res.locals.requestId === 'string' ? res.locals.requestId : undefined;

  if (error instanceof ZodError) {
    const formattedErrors = error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
      code: issue.code,
    }));

    logger.warn({ requestId, path: req.path, errors: formattedErrors }, 'Validation error');
    sendError(res, 'Validation failed', 400, formattedErrors);
    return;
  }

  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      logger.error({ err: error, requestId, path: req.path }, error.message);
    } else {
      logger.warn({ requestId, path: req.path, statusCode: error.statusCode }, error.message);
    }
    sendError(res, error.message, error.statusCode, error.details);
    return;
  }

  logger.error({ err: error, requestId, path: req.path }, 'Unhandled server error');

  const message =
    env.NODE_ENV === 'production'
      ? 'Internal server error'
      : error.message || 'Internal server error';

  sendError(res, message, 500);
};
