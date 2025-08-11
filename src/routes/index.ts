import { Elysia } from 'elysia';
import { priceController } from '../controllers/price.controller';
import { signalController } from '../controllers/signal.controller';
import { trainingController } from '../controllers/training.controller';
import { simulationController } from '../controllers/simulation.controller';

export const routes = (app: Elysia) => {
  app.group('/api', (app) =>
    app.use(priceController).use(signalController).use(trainingController).use(simulationController),
  );
  return app;
};