import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const mindsdb = new Sequelize(
  'mindsdb',
  process.env.MINDSDB_USER,
  process.env.MINDSDB_PASSWORD,
  {
    host: process.env.MINDSDB_HOST || 'mindsdb',
    port: Number(process.env.MINDSDB_PORT) || 47334,
    dialect: 'mysql',
    logging: false,
  },
);

export default mindsdb;
