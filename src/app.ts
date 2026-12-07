import HyperExpress from 'hyper-express';
import { corsMiddleware } from '@/common/middlewares/cors.middleware';
import { globalErrorHandler, notFoundHandler } from '@/common/middlewares/error-handler.middleware';
import { rateLimitMiddleware } from '@/common/middlewares/rate-limit.middleware';
import { requestIdMiddleware } from '@/common/middlewares/request-id.middleware';
import { requestLoggerMiddleware } from '@/common/middlewares/request-logger.middleware';
import { securityHeadersMiddleware } from '@/common/middlewares/security-headers.middleware';
import { registerSwaggerRoutes } from '@/common/openapi/swagger.controller';
import { env } from '@/config/env';
import { createExampleRouter } from '@/modules/example/routes/example.routes';
import { createHealthRouter } from '@/modules/health/routes/health.routes';

export function createApp(): HyperExpress.Server {
  const app = new HyperExpress.Server({
    fast_buffers: true,
    trust_proxy: true,
  });

  app.use(requestIdMiddleware);
  app.use(requestLoggerMiddleware);
  app.use(securityHeadersMiddleware);
  app.use(corsMiddleware);
  app.use(rateLimitMiddleware);

  registerSwaggerRoutes(app);

  app.use(`${env.API_PREFIX}/health`, createHealthRouter());
  app.use(`${env.API_PREFIX}/examples`, createExampleRouter());

  app.set_not_found_handler(notFoundHandler);
  app.set_error_handler(globalErrorHandler);

  return app;
}
