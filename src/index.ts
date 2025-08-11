import { Elysia } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { routes } from './routes';
import sequelize from './config/database';
import { startScheduler } from './cron/scheduler';
import logger from './utils/logger';

const app = new Elysia();

app.use(swagger());
app.use(routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  try {
    await sequelize.sync();
    logger.info('Database synced');
    startScheduler();
    logger.info('Cron scheduler started');
    logger.info(`Server is running on http://localhost:${PORT}`);
  } catch (error) {
    logger.error('Failed to start server:');
    console.error(error);
  }
});
