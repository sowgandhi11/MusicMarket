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

// Create TypeORM DataSource
export const AppDataSource = new DataSource({
  type: process.env.DB_TYPE as 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.DB_SYNCHRONIZE === 'true', // Converts string to boolean
  logging: process.env.DB_LOGGING === 'true',
  entities: [Artist, Album], 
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
    console.log('Database connected successfully');

    // Start the server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });
