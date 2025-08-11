import mindsdb from '../config/mindsdb';

const MODEL_NAME = 'btc_price_predictor';

export const trainModel = async () => {
  try {
    await mindsdb.query(`
      CREATE OR REPLACE MODEL ${MODEL_NAME}
      FROM files (SELECT * FROM btc_prices)
      PREDICT price
      ORDER BY timestamp
      WINDOW 10
      HORIZON 1;
    `);
    return { success: true };
  } catch (error) {
    console.error('Error training model:', error);
    return { success: false };
  }
};

export const predictPrice = async () => {
  try {
    const result: any = await mindsdb.query(`
      SELECT price_predicted
      FROM ${MODEL_NAME}
      WHERE timestamp = (SELECT MAX(timestamp) FROM btc_prices);
    `);
    const predictedPrice = result[0][0].price_predicted;
    return { success: true, predictedPrice };
  } catch (error) {
    console.error('Error predicting price:', error);
    return { success: false };
  }
};
