import 'reflect-metadata';
import { DataSource } from 'typeorm';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import artistRoutes from './routes/artistRoutes';
import { errorHandler } from './utils/errorHandler';
import Artist from './entities/artist.entity';
import Album from './entities/album.entity';

// Load environment variables
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
  'DB_TYPE',
  'DB_HOST',
  'DB_PORT',
  'DB_USERNAME',
  'DB_PASSWORD',
  'DB_NAME',
  'PORT',
];

requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    console.error(`Error: Missing required environment variable ${key}`);
    process.exit(1); // Exit with error code
  }
});

// Create TypeORM DataSource
export const AppDataSource = new DataSource({
  type: process.env.DB_TYPE as 'postgres', // Specify the type if it's known
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.DB_SYNCHRONIZE === 'true', // Converts string to boolean
  logging: process.env.DB_LOGGING === 'true', // Converts string to boolean
  entities: [Artist, Album], // Add all entity classes
  migrations: ['src/migrations/**/*.ts'], // Path to migrations
  subscribers: ['src/subscribers/**/*.ts'], // Path to subscribers
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/artists', artistRoutes);

// Error-handling middleware (placed after routes)
app.use(errorHandler);

// Initialize database connection and start server

AppDataSource.initialize()
  .then(() => {
    console.log('Database initialized');
  })
  .catch((error) => {
    console.error('Error during Data Source initialization', error);
  });
