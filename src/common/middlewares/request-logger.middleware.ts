import type { MiddlewareNext, Request, Response } from 'hyper-express';
import { logger } from '@/common/utils/logger';

export function requestLoggerMiddleware(req: Request, res: Response, next: MiddlewareNext): void {
  const start = performance.now();

  res.once('finish', () => {
    const durationMs = Number((performance.now() - start).toFixed(2));
    const requestId = typeof res.locals.requestId === 'string' ? res.locals.requestId : undefined;
    const statusCode = res.statusCode ?? 200;

    const logPayload = {
      requestId,
      method: req.method,
      path: req.path,
      statusCode,
      durationMs,
      ip: req.ip,
    };

    if (statusCode >= 500) {
      logger.error(logPayload, 'HTTP Request');
    } else if (statusCode >= 400) {
      logger.warn(logPayload, 'HTTP Request');
    } else {
      logger.info(logPayload, 'HTTP Request');
    }
  });

  next();
}
