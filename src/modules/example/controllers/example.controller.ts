import type { Request, Response } from 'hyper-express';
import { getValidated } from '@/common/middlewares/validate.middleware';
import { sendSuccess } from '@/common/utils/api-response';
import { exampleService } from '@/modules/example/services/example.service';
import type {
  CreateExampleInput,
  ListExamplesQuery,
  UpdateExampleInput,
} from '@/modules/example/types/example.types';

export const exampleController = {
  list(req: Request, res: Response): void {
    const { query } = getValidated<unknown, ListExamplesQuery>(req);
    const result = exampleService.list(query);
    sendSuccess(res, result, 'Examples retrieved successfully');
  },

  getById(req: Request, res: Response): void {
    const { params } = getValidated<unknown, unknown, { id: string }>(req);
    const item = exampleService.getById(params.id);
    sendSuccess(res, item, 'Example retrieved successfully');
  },

  create(req: Request, res: Response): void {
    const { body } = getValidated<CreateExampleInput>(req);
    const created = exampleService.create(body);
    sendSuccess(res, created, 'Example created successfully', 201);
  },

  update(req: Request, res: Response): void {
    const { body, params } = getValidated<UpdateExampleInput, unknown, { id: string }>(req);
    const updated = exampleService.update(params.id, body);
    sendSuccess(res, updated, 'Example updated successfully');
  },

  remove(req: Request, res: Response): void {
    const { params } = getValidated<unknown, unknown, { id: string }>(req);
    const result = exampleService.remove(params.id);
    sendSuccess(res, result, 'Example deleted successfully');
  },
};
