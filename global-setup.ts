import { FullConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
import path from 'path';

async function globalSetup(config: FullConfig) {
  const envFile = process.env.ENV_FILE || '.env'; 
  dotenv.config({
    path: path.resolve(process.cwd(), envFile),
  });
  console.log(`Loaded environment variables from: ${envFile}`);
  console.log("BROWSERSTACK_RUN:", process.env.BROWSERSTACK_RUN);
}

export default globalSetup;