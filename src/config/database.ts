import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'btc_trader_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'your_strong_password',
  {
    host: process.env.DB_HOST || 'db',
    dialect: 'mariadb',
    logging: false,
  },
);

export default sequelize;
