import { z } from 'zod';
import { createApiResponseSchema, openApiRegistry } from '@/common/openapi/registry';
import { env } from '@/config/env';

export const exampleItemSchema = z
  .object({
    id: z.uuid().openapi({ example: '550e8400-e29b-41d4-a716-446655440000' }),
    title: z.string().openapi({ example: 'Sample Item' }),
    description: z.string().nullable().openapi({ example: 'Example item description' }),
    isActive: z.boolean().openapi({ example: true }),
    createdAt: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
    updatedAt: z.iso.datetime().openapi({ example: '2026-01-01T00:00:00.000Z' }),
  })
  .openapi('ExampleItem');

export const exampleParamsSchema = z.object({
  id: z.uuid().openapi({
    param: { name: 'id', in: 'path' },
    example: '550e8400-e29b-41d4-a716-446655440000',
  }),
});

export const listExamplesQuerySchema = z.object({
  search: z.string().trim().min(1).optional().openapi({ example: 'sample' }),
  isActive: z
    .enum(['true', 'false'])
    .transform((val) => val === 'true')
    .optional()
    .openapi({ example: 'true' }),
  page: z.coerce.number().int().min(1).default(1).openapi({ example: 1 }),
  limit: z.coerce.number().int().min(1).max(100).default(10).openapi({ example: 10 }),
});

export const createExampleBodySchema = z
  .object({
    title: z.string().trim().min(1).max(120).openapi({ example: 'New Example Item' }),
    description: z
      .string()
      .trim()
      .max(500)
      .nullable()
      .optional()
      .openapi({ example: 'Optional description' }),
    isActive: z.boolean().optional().openapi({ example: true }),
  })
  .openapi('CreateExampleBody');

export const updateExampleBodySchema = z
  .object({
    title: z.string().trim().min(1).max(120).optional().openapi({ example: 'Updated Title' }),
    description: z
      .string()
      .trim()
      .max(500)
      .nullable()
      .optional()
      .openapi({ example: 'Updated description' }),
    isActive: z.boolean().optional().openapi({ example: false }),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
  .openapi('UpdateExampleBody');

const paginatedExamplesSchema = z
  .object({
    items: z.array(exampleItemSchema),
    total: z.number().int().openapi({ example: 1 }),
    page: z.number().int().openapi({ example: 1 }),
    limit: z.number().int().openapi({ example: 10 }),
  })
  .openapi('PaginatedExamples');

const basePath = `${env.API_PREFIX}/examples`;

openApiRegistry.registerPath({
  method: 'get',
  path: basePath,
  tags: ['Examples'],
  summary: 'List examples',
  description: 'Retrieve a paginated list of example items.',
  request: {
    query: listExamplesQuerySchema,
  },
  responses: {
    200: {
      description: 'Paginated list of examples',
      content: {
        'application/json': {
          schema: createApiResponseSchema(paginatedExamplesSchema),
        },
      },
    },
  },
});

openApiRegistry.registerPath({
  method: 'get',
  path: `${basePath}/{id}`,
  tags: ['Examples'],
  summary: 'Get example by ID',
  request: {
    params: exampleParamsSchema,
  },
  responses: {
    200: {
      description: 'Example item found',
      content: {
        'application/json': {
          schema: createApiResponseSchema(exampleItemSchema),
        },
      },
    },
    404: {
      description: 'Example item not found',
    },
  },
});

openApiRegistry.registerPath({
  method: 'post',
  path: basePath,
  tags: ['Examples'],
  summary: 'Create example',
  request: {
    body: {
      required: true,
      content: {
        'application/json': {
          schema: createExampleBodySchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Example item created',
      content: {
        'application/json': {
          schema: createApiResponseSchema(exampleItemSchema),
        },
      },
    },
  },
});

openApiRegistry.registerPath({
  method: 'patch',
  path: `${basePath}/{id}`,
  tags: ['Examples'],
  summary: 'Update example',
  request: {
    params: exampleParamsSchema,
    body: {
      required: true,
      content: {
        'application/json': {
          schema: updateExampleBodySchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'Example item updated',
      content: {
        'application/json': {
          schema: createApiResponseSchema(exampleItemSchema),
        },
      },
    },
    404: {
      description: 'Example item not found',
    },
  },
});

openApiRegistry.registerPath({
  method: 'delete',
  path: `${basePath}/{id}`,
  tags: ['Examples'],
  summary: 'Delete example',
  request: {
    params: exampleParamsSchema,
  },
  responses: {
    200: {
      description: 'Example item deleted',
      content: {
        'application/json': {
          schema: createApiResponseSchema(z.object({ id: z.uuid() })),
        },
      },
    },
    404: {
      description: 'Example item not found',
    },
  },
});
