import { HttpError } from '../utils/errorHandler';
import { AppDataSource } from '../app';
import { Repository } from 'typeorm';
import Artist from '../entities/artist.entity';

class ArtistService {
   private static getRepository(): Repository<Artist> {
       if (!AppDataSource.isInitialized) {
         throw new Error('DataSource is not initialized. Ensure database connection is established before accessing repositories.');
       }
        return AppDataSource.getRepository(Artist);
   }

  static async getAllArtists(): Promise<Artist[]> {
    return await this.getRepository().find();
  }

  static async getArtistById(id: string): Promise<Artist> {
    const artistId = parseInt(id, 10);
    if (isNaN(artistId)) {
      console.log('Id: %d is not a number', id);
      throw new HttpError(400, 'Invalid artist ID');
    }
    const artist = await this.getRepository().findOneBy({ id: artistId }); // Pass an object with the key `id`
    if (!artist) {
      console.log('Artist not found');
      throw new HttpError(404, 'Artist not found');
    }
    return artist;
  }

  static async createArtist(data: Partial<Artist>): Promise<Artist> { // Specify type for `data`
    const newArtist = this.getRepository().create(data); // Create doesn't save, so call save explicitly
    return await this.getRepository().save(newArtist);
  }

  static async updateArtist(id: string, data: Partial<Artist>): Promise<Artist> { // Use `Partial<Artist>` for data
    const artist = await this.getArtistById(id);
    await this.getRepository().update(artist.id, data); // `update` requires ID and partial data
    return await this.getArtistById(id); // Return the updated artist after saving
  }
}

export default ArtistService;
