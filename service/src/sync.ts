import 'reflect-metadata';
import { DataSource } from 'typeorm';
import Artist from './entities/artist.entity';
import Album from './entities/album.entity';

// Configure and initialize the TypeORM DataSource
const AppDataSource = new DataSource({
  type: 'postgres', // Update with your database type
  host: 'localhost',
  port: 5432,
  username: 'your_db_username',
  password: 'your_db_password',
  database: 'your_db_name',
  synchronize: true, // Use with caution in production
  logging: false,
  entities: [Artist, Album],
});

(async () => {
  try {
    // Initialize the data source
    await AppDataSource.initialize();
    console.log('Database connected and initialized successfully.');

    // Get repositories
    const artistRepository = AppDataSource.getRepository(Artist);
    const albumRepository = AppDataSource.getRepository(Album);

    // Example: Create an Artist
    const artist = artistRepository.create({
      name: 'Taylor Swift',
      walletAddress: '0x123456789abcdef',
    });
    await artistRepository.save(artist);

    // Example: Create an Album
    const album = albumRepository.create({
      name: 'Evermore',
      symbol: 'EVR',
      artist: artist, // Assuming a Many-to-One relationship with Artist
      metadataURI: 'https://example.com/evermore-metadata',
    });
    await albumRepository.save(album);

    console.log('Artist and Album created:', {
      artist,
      album,
    });
  } catch (error) {
    console.error('Error during database setup:', error);
  } finally {
    // Close the data source
    await AppDataSource.destroy();
    console.log('Database connection closed.');
  }
})();
