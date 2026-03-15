import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import Fastify from 'fastify';
import { loadEnv } from '@nexus-search-trust/config';
import { AppError } from './lib/errors.js';
import { registerV1Routes } from './routes/v1.js';

export function buildApp() {
  const env = loadEnv();

  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
      base: { service: 'nexus-search-trust-api' },
      redact: {
        paths: ['req.headers.authorization', 'req.body.ipHash', 'req.body.userAgentHash'],
        remove: true,
      },
    },
  });

  app.register(helmet);
  app.register(cors, {
    origin: env.CORS_ORIGINS.split(',').map((item) => item.trim()),
    methods: ['GET', 'POST', 'OPTIONS'],
  });

  app.get('/health', () => ({ status: 'ok', time: new Date().toISOString() }));
  app.get('/metrics', () => ({
    service: 'nexus-search-trust-api',
    uptimeSeconds: process.uptime(),
    now: new Date().toISOString(),
  }));

  app.register(registerV1Routes);

  app.setErrorHandler((error, request, reply) => {
    request.log.error({ err: error }, 'Request failed');

    if (error instanceof AppError) {
      return reply.code(error.statusCode).send({
        error: {
          code: error.code,
          message: error.message,
          details: error.details,
        },
      });
    }

    if (typeof error === 'object' && error !== null && 'issues' in error) {
      return reply.code(400).send({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'The request payload is invalid.',
          details: error,
        },
      });
    }

    return reply.code(500).send({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An internal error occurred.',
      },
    });
  });

  return app;
}
