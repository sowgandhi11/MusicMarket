// Note: standalone script for one-time database setup.

import sequelize from './config/db';
import Artist from './entities/artist.entity';
import Album from './entities/album.entity';

(async () => {
  try {
    // Synchronize database schema
    await sequelize.sync({ alter: true }); // Use {force: true} for a clean slate
    console.log('Database synchronized successfully.');

    // Example: Create an Artist
    const artist = await Artist.create({
      name: 'Taylor Swift',
      walletAddress: '0x123456789abcdef',
    });

    // Example: Create an Album
    const album = await Album.create({
      name: 'Evermore',
      symbol: 'EVR',
      artistId: artist.id,
      metadataURI: 'https://example.com/evermore-metadata',
    });

    console.log('Artist and Album created:', {
      artist: artist.toJSON(),
      album: album.toJSON(),
    });
  } catch (error) {
    console.error('Error syncing the database:', error);
  } finally {
    await sequelize.close();
  }
})();
