import { HttpError } from '../utils/errorHandler';
import { AppDataSource } from '../index';
import Artist from '../entities/artist.entity';

const artistRepository = AppDataSource.getRepository(Artist);

class ArtistService {
  static async getAllArtists(): Promise<Artist[]> {
    return await artistRepository.find();
  }

  static async getArtistById(id: string): Promise<Artist> {
    const artistId = parseInt(id, 10);
    if (isNaN(artistId)) { 
      console.log('Id: %d is not a number', id);
      throw new HttpError(400, 'Invalid artist ID');
    }
    const artist = await artistRepository.findOneBy(artistId);
    if (!artist) {
      console.log('Artist not found');
      throw new HttpError(404, 'Artist not found');
    }
    return artist;
  }

  static async createArtist(data): Promise<Artist> {
    return await artistRepository.create(data);
  }

  static async updateArtist(id: string, data: Partial<ArtistAttributes>): Promise<Artist> {
    const artist = await this.getArtistById(id);
    return await artistRepository.update(data);
  }
}

export default ArtistService;
