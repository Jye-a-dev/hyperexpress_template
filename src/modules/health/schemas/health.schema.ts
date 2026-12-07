import { z } from 'zod';
import { createApiResponseSchema, openApiRegistry } from '@/common/openapi/registry';
import { env } from '@/config/env';

export const healthDataSchema = z
  .object({
    status: z.literal('ok').openapi({ example: 'ok' }),
    uptime: z.number().openapi({ example: 123.45 }),
    environment: z.string().openapi({ example: 'development' }),
  })
  .openapi('HealthData');

openApiRegistry.registerPath({
  method: 'get',
  path: `${env.API_PREFIX}/health`,
  tags: ['Health'],
  summary: 'Health check endpoint',
  description: 'Returns server health status, uptime, and environment.',
  security: [],
  responses: {
    200: {
      description: 'Server is healthy',
      content: {
        'application/json': {
          schema: createApiResponseSchema(healthDataSchema),
        },
      },
    },
  },
});
