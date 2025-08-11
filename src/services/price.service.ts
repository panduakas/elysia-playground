import axios from 'axios';
import BtcPrice from '../models/BtcPrice';
import dotenv from 'dotenv';

dotenv.config();

const CRYPTO_API_URL = process.env.CRYPTO_API_URL as string;

export const syncPrice = async () => {
  try {
    const response = await axios.get(CRYPTO_API_URL);
    const price = response.data.bitcoin.usd;
    await BtcPrice.create({ price });
    return { success: true, price };
  } catch (error) {
    console.error('Error syncing price:', error);
    return { success: false };
  }
};

export const getLatestPrices = async (limit = 100) => {
  return BtcPrice.findAll({ limit, order: [['timestamp', 'DESC']] });
};
