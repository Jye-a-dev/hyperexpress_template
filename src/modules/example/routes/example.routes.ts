import HyperExpress from 'hyper-express';
import { validate } from '@/common/middlewares/validate.middleware';
import { exampleController } from '@/modules/example/controllers/example.controller';
import {
  createExampleBodySchema,
  exampleParamsSchema,
  listExamplesQuerySchema,
  updateExampleBodySchema,
} from '@/modules/example/schemas/example.schema';

export function createExampleRouter(): HyperExpress.Router {
  const router = new HyperExpress.Router();

  router.get('/', validate({ query: listExamplesQuerySchema }), exampleController.list);
  router.get('/:id', validate({ params: exampleParamsSchema }), exampleController.getById);
  router.post('/', validate({ body: createExampleBodySchema }), exampleController.create);
  router.patch(
    '/:id',
    validate({ params: exampleParamsSchema, body: updateExampleBodySchema }),
    exampleController.update,
  );
  router.delete('/:id', validate({ params: exampleParamsSchema }), exampleController.remove);

  return router;
}
