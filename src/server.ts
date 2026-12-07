import { env } from '@/config/env';
import { createApp } from '@/app';
import { logger } from '@/common/utils/logger';

async function bootstrap(): Promise<void> {
  const app = createApp();

  await app.listen(env.PORT);

  logger.info(
    {
      port: env.PORT,
      environment: env.NODE_ENV,
      apiPrefix: env.API_PREFIX,
      swaggerPath: env.SWAGGER_PATH,
    },
    `Server listening on ${env.APP_URL}`,
  );

  const shutdown = (signal: string) => {
    logger.info({ signal }, 'Shutting down server gracefully...');
    app.close();
    process.exit(0);
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch((error: unknown) => {
  logger.fatal({ err: error }, 'Failed to start server');
  process.exit(1);
});
