import type { Request, Response } from 'hyper-express';
import { sendSuccess } from '@/common/utils/api-response';
import { env } from '@/config/env';

export function getHealth(_req: Request, res: Response): void {
  sendSuccess(
    res,
    {
      status: 'ok' as const,
      uptime: Number(process.uptime().toFixed(2)),
      environment: env.NODE_ENV,
    },
    'Service is healthy',
  );
}
