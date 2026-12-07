import type { MiddlewareNext, Request, Response } from 'hyper-express';
import { env } from '@/config/env';
import { TooManyRequestsError } from '@/common/errors/app-error';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

// Periodic cleanup to prevent unbounded memory growth
const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}, env.RATE_LIMIT_WINDOW_MS);

cleanupTimer.unref();

export function rateLimitMiddleware(req: Request, res: Response, next: MiddlewareNext): void {
  const now = Date.now();
  const key = req.ip || 'unknown';
  const existing = store.get(key);

  let entry: RateLimitEntry;
  if (!existing || existing.resetAt <= now) {
    entry = {
      count: 1,
      resetAt: now + env.RATE_LIMIT_WINDOW_MS,
    };
    store.set(key, entry);
  } else {
    existing.count += 1;
    entry = existing;
  }

  const remaining = Math.max(0, env.RATE_LIMIT_MAX - entry.count);
  const resetSeconds = Math.ceil((entry.resetAt - now) / 1000);

  res.setHeader('X-RateLimit-Limit', String(env.RATE_LIMIT_MAX));
  res.setHeader('X-RateLimit-Remaining', String(remaining));
  res.setHeader('X-RateLimit-Reset', String(resetSeconds));

  if (entry.count > env.RATE_LIMIT_MAX) {
    res.setHeader('Retry-After', String(resetSeconds));
    next(new TooManyRequestsError('Rate limit exceeded. Please try again later.'));
    return;
  }

  next();
}
