import { Elysia } from 'elysia';
import { getLatestPrices, syncPrice } from '../services/price.service';

export const priceController = (app: Elysia) => {
  app.get('/prices', async () => {
    return getLatestPrices();
  });

  app.post('/sync', async () => {
    return syncPrice();
  });

  return app;
};
