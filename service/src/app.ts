import 'reflect-metadata';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import artistRoutes from './routes/artistRoutes';
// import usdcRoutes from './routes/usdcRoutes';
import { errorHandler } from './utils/errorHandler';
import { initializeDatabase } from './datasource';

// Environment variables loaded from docker compose

// Validate environment variables
const requiredEnvVars = [
  'DB_TYPE',
  'DB_HOST',
  'DB_PORT',
  'DB_USERNAME',
  'DB_PASSWORD',
  'DB_NAME',
  'PORT',
];

const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);
if (missingEnvVars.length) {
  console.error(`Missing required environment variables: ${missingEnvVars.join(', ')}`);
  process.exit(1);
}


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/artists', artistRoutes);
// app.use('/token', usdcRoutes);

// Error-handling middleware
app.use(errorHandler);

// Initialize database and start the server
initializeDatabase()
  .then(() => {
    const port = parseInt(process.env.PORT || '3000', 10);
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize the database:', error);
  });