// dataSource.ts
import { DataSource } from 'typeorm';
import Artist from './entities/artist.entity';
import Album from './entities/album.entity';
import dotenv from 'dotenv';

dotenv.config();


export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.DB_SYNCHRONIZE === 'true',
  logging: process.env.DB_LOGGING === 'true',
  entities: [Artist, Album],
});
// Export an initialize function
export const initializeDatabase = async (): Promise<void> => {
    try {
      if (!AppDataSource.isInitialized) {
        console.log('Initializing AppDataSource...');
        await AppDataSource.initialize();
        console.log('Database initialized successfully');
      }
    } catch (error) {
      console.error('Error during AppDataSource initialization:', error);
      process.exit(1); // Exit the process if database initialization fails
    }
  };