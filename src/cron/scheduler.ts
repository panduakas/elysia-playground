import cron from 'node-cron';
import { hourlyJob } from './jobs/hourly.job';
import dotenv from 'dotenv';

dotenv.config();

const CRON_SCHEDULE = process.env.CRON_SCHEDULE || '0 * * * *';

export const startScheduler = () => {
  cron.schedule(CRON_SCHEDULE, hourlyJob);
};
