import { randomUUID } from 'node:crypto';
import type { MiddlewareNext, Request, Response } from 'hyper-express';

export function requestIdMiddleware(req: Request, res: Response, next: MiddlewareNext): void {
  const incomingId = req.header('x-request-id');
  const requestId = incomingId && incomingId.trim().length > 0 ? incomingId.trim() : randomUUID();

  res.locals.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);
  next();
}
