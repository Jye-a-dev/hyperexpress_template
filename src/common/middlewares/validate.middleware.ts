import type { MiddlewareHandler, Request, Response } from 'hyper-express';
import { type ZodType } from 'zod';
import { BadRequestError } from '@/common/errors/app-error';

export interface ValidationSchemas<
  TBody extends ZodType = ZodType,
  TQuery extends ZodType = ZodType,
  TParams extends ZodType = ZodType,
> {
  body?: TBody;
  query?: TQuery;
  params?: TParams;
}

export interface ValidatedData<TBody = unknown, TQuery = unknown, TParams = unknown> {
  body: TBody;
  query: TQuery;
  params: TParams;
}

export function validate<
  TBody extends ZodType = ZodType,
  TQuery extends ZodType = ZodType,
  TParams extends ZodType = ZodType,
>(schemas: ValidationSchemas<TBody, TQuery, TParams>): MiddlewareHandler {
  return async (req: Request, _res: Response) => {
    const validated: ValidatedData = {
      body: undefined,
      query: undefined,
      params: undefined,
    };

    if (schemas.params) {
      validated.params = await schemas.params.parseAsync(req.path_parameters);
    }

    if (schemas.query) {
      validated.query = await schemas.query.parseAsync(req.query_parameters);
    }

    if (schemas.body) {
      let rawBody: unknown;
      try {
        rawBody = await req.json();
      } catch {
        throw new BadRequestError('Invalid JSON request body');
      }
      validated.body = await schemas.body.parseAsync(rawBody);
    }

    req.locals.validated = validated;
  };
}

export function getValidated<TBody = unknown, TQuery = unknown, TParams = unknown>(
  req: Request,
): ValidatedData<TBody, TQuery, TParams> {
  return req.locals.validated as ValidatedData<TBody, TQuery, TParams>;
}
