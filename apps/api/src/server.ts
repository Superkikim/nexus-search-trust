import { loadEnv } from '@nexus-search-trust/config';
import { buildApp } from './app.js';

async function start() {
  const env = loadEnv();
  const app = buildApp();

  await app.listen({
    host: env.API_HOST,
    port: env.API_PORT,
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
