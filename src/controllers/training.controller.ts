import { Elysia } from 'elysia';
import { trainModel, predictPrice } from '../services/mindsdb.service';
import { generateSignal } from '../services/trading.service';

export const trainingController = (app: Elysia) => {
  app.post('/train', async () => {
    return trainModel();
  });

  app.post('/predict', async () => {
    const prediction = await predictPrice();
    if (prediction.success) {
      return generateSignal(prediction.predictedPrice as number);
    }
    return prediction;
  });

  return app;
};