import HyperExpress from 'hyper-express';
import { getHealth } from '@/modules/health/controllers/health.controller';
import '@/modules/health/schemas/health.schema';

export function createHealthRouter(): HyperExpress.Router {
  const router = new HyperExpress.Router();

  router.get('/', getHealth);

  return router;
}
