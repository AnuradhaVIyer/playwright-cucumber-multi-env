import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from the file specified by the ENV_FILE
// environment variable. This is set by the `cross-env` command.
dotenv.config({ path: process.env.ENV_FILE });