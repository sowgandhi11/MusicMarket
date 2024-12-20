import { HttpError } from '../utils/errorHandler';
import { AppDataSource } from '../datasource';
import { Repository } from 'typeorm';
import Artist from '../entities/artist.entity';
import { CreateArtistDto } from '../dtos/createArtist.dto';
import { UpdateArtistDto } from '../dtos/updateArtist.dto';
import dotenv from 'dotenv';
dotenv.config();

let artistRepository: Repository<Artist>;

// Initialize artistRepository after AppDataSource is initialized
(async () => {
  try {
    console.log('Testing database connection...');
    if (!AppDataSource.isInitialized) {
      console.log('Initializing AppDataSource...');
      await AppDataSource.initialize();
      console.log('Database connection initialized');
    }
    artistRepository = AppDataSource.getRepository(Artist);
    console.log('Artist repository initialized successfully');
    console.log('Connection successful');
  } catch (error) {
    console.error('Connection failed:', error);
  }
})();

class ArtistService {

  /**
   * Verify the existence of an artist by their wallet address
   * @param signerAddress - The wallet address of the artist
   * @returns The artist entity if found
   * @throws HttpError if the artist is not found
   */
  static async verifyArtist(signerAddress: string): Promise<Artist> {
    try {
      const artist = await artistRepository.findOneBy({ walletAddress: signerAddress });
      if (!artist) {
        throw new HttpError(404, `Artist not found for wallet address: ${signerAddress}`);
      }
      return artist;
    } catch (error) {
      console.error('Error verifying artist:', error);
      throw new HttpError(500, 'Failed to verify artist');
    }
  }

  static async getAllArtists(): Promise<Artist[]> {
    return await artistRepository.find();
  }

  static async getArtistById(id: string): Promise<Artist> {
    const artistId = parseInt(id, 10);
    if (isNaN(artistId)) {
      console.log('Id: %d is not a number', id);
      throw new HttpError(400, 'Invalid artist ID');
    }
    const artist = await artistRepository.findOneBy({ id: artistId }); 
    if (!artist) {
      console.log('Artist not found');
      throw new HttpError(404, 'Artist not found');
    }
    return artist;
  }

  static async createArtist(data: CreateArtistDto): Promise<Artist> { 
    const newArtist = artistRepository.create(data); // Create doesn't save, so call save explicitly
    return await artistRepository.save(newArtist);
  }

  static async updateArtist(id: string, data: UpdateArtistDto): Promise<Artist> { 
    const artistId = parseInt(id);
    if (isNaN(artistId)) {
      throw new HttpError(404, 'Invalid artist Id in query param');
    }
    const artist = await artistRepository.findOneBy({ id:artistId });
    if (!artist) {
      throw new HttpError(404, `Artist with ID ${artistId} not found`);
    }
    const updatedArtist = await artistRepository.update(artist.id, data); // `update` requires ID and partial data
    if (!updatedArtist) {
      throw new HttpError(500, `Failed to fetch updated artist with ID ${artistId}`);
    }
    return await this.getArtistById(id);
  }
}

export default ArtistService;
