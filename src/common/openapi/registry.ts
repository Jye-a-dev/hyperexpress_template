import {
  extendZodWithOpenApi,
  OpenApiGeneratorV31,
  OpenAPIRegistry,
} from '@asteasolutions/zod-to-openapi';
import { z } from 'zod';
import { env } from '@/config/env';

extendZodWithOpenApi(z);

export const openApiRegistry = new OpenAPIRegistry();

openApiRegistry.registerComponent('securitySchemes', 'bearerAuth', {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description: 'Enter JWT Bearer token',
});

export function createApiResponseSchema<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({
    success: z.boolean().openapi({ example: true }),
    data: dataSchema.nullable(),
    message: z.string().openapi({ example: 'Success' }),
    timestamp: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
  });
}

export function generateOpenApiDocument() {
  const generator = new OpenApiGeneratorV31(openApiRegistry.definitions);

  return generator.generateDocument({
    openapi: '3.1.0',
    info: {
      title: 'HyperExpress TypeScript API',
      version: '1.0.0',
      description: 'Production-ready HyperExpress API template with Zod & OpenAPI 3.1',
    },
    servers: [
      {
        url: env.APP_URL,
        description: `${env.NODE_ENV} server`,
      },
    ],
    security: [{ bearerAuth: [] }],
  });
}
