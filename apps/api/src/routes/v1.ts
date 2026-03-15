import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { InMemoryRepository } from '../services/in-memory-repository.js';
import { ReputationService } from '../services/reputation-service.js';

export function registerV1Routes(app: FastifyInstance) {
  const service = new ReputationService(new InMemoryRepository());

  app.post('/api/v1/report', async (request, reply) => {
    const ip = request.ip;
    const response = await service.submitReport(request.body, ip);
    return reply.code(201).send(response);
  });

  app.get('/api/v1/reputation', async (request, reply) => {
    const query = z.object({ domain: z.string().trim().min(1) }).parse(request.query);
    const response = await service.getReputation(query.domain);
    return reply.send(response);
  });

  app.get('/api/v1/list', async (request, reply) => {
    const query = z
      .object({ limit: z.coerce.number().int().min(1).max(1000).default(200) })
      .parse(request.query);
    const response = await service.list(query.limit);
    return reply.send({ items: response, count: response.length });
  });

  app.post('/api/v1/appeal', async (request, reply) => {
    const response = await service.submitAppeal(request.body);
    return reply.code(202).send(response);
  });
}
