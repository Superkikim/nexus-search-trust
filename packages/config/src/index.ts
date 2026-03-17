import { z } from 'zod';

export const DEFAULT_API_BASE_URL = 'https://api.nexus-prod.dev';

const appEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_HOST: z.string().default('0.0.0.0'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(8787),
  API_BASE_URL: z.string().url().default(DEFAULT_API_BASE_URL),
  DATABASE_URL: z
    .string()
    .min(1)
    .default('postgresql://nexus:nexus@localhost:5432/nexus_search_trust'),
  REDIS_URL: z.string().min(1).default('redis://localhost:6379/0'),
  CORS_ORIGINS: z.string().default('moz-extension://*,https://nexus-prod.dev'),
  REPUTATION_CACHE_TTL_SECONDS: z.coerce.number().int().min(30).default(900),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});

export type AppEnv = z.infer<typeof appEnvSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): AppEnv {
  return appEnvSchema.parse(source);
}
