import { Elysia, t } from 'elysia';
import { runSimulation } from '../services/simulation.service';

export const simulationController = new Elysia({ prefix: '/simulation' })
  .post(
    '/',
    async ({ body }) => {
      const { initialBalance, from, to } = body;
      return runSimulation(initialBalance, new Date(from), new Date(to));
    },
    {
      body: t.Object({
        initialBalance: t.Number(),
        from: t.String(),
        to: t.String(),
      }),
    }
  );
