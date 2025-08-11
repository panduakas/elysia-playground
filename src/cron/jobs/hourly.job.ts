import { syncPrice } from '../../services/price.service';
import { trainModel, predictPrice } from '../../services/mindsdb.service';
import { generateSignal } from '../../services/trading.service';
import logger from '../../utils/logger';

export const hourlyJob = async () => {
  logger.info('Starting hourly job...');

  const syncResult = await syncPrice();
  if (!syncResult.success) {
    logger.error('Hourly job failed: Price sync error');
    return;
  }
  logger.info(`Price synced: ${syncResult.price}`);

  const trainResult = await trainModel();
  if (!trainResult.success) {
    logger.error('Hourly job failed: Model training error');
    return;
  }
  logger.info('Model training complete');

  const predictResult = await predictPrice();
  if (!predictResult.success) {
    logger.error('Hourly job failed: Prediction error');
    return;
  }
  logger.info(`Price predicted: ${predictResult.predictedPrice}`);

  const signalResult = await generateSignal(predictResult.predictedPrice as number);
  logger.info(
    `[${new Date().toISOString()}] Signal: ${signalResult.signal}, Predicted: ${signalResult.predictedPrice}`,
  );

  logger.info('Hourly job finished.');
};
