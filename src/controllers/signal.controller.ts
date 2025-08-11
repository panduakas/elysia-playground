import { Elysia } from 'elysia';
import { getLatestSignal } from '../services/trading.service';

export const signalController = (app: Elysia) => {
  app.get('/signal', async () => {
    return getLatestSignal();
  });

  return app;
};