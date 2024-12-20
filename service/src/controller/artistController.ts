import { Request, Response, NextFunction } from 'express';
import ArtistService from '../services/artistService';
import { CreateArtistDto } from '../dtos/createArtist.dto';
import { validateOrThrow } from '../utils/dtoValidation';
import { UpdateArtistDto } from '../dtos/updateArtist.dto';

class ArtistController {
  static async getAllArtists(req: Request, res: Response, next: NextFunction) {
    try {
      const artists = await ArtistService.getAllArtists();
      res.status(200).json(artists);
    } catch (error) {
      next(error);
    }
  }

  static async getArtistById(req: Request, res: Response, next: NextFunction) {
    try {
      const artist = await ArtistService.getArtistById(req.params.id);
      res.status(200).json(artist);
    } catch (error) {
      next(error);
    }
  }

  static async createArtist(req: Request, res: Response, next: NextFunction) {
    try {
      await validateOrThrow(CreateArtistDto, req.body); // Validate DTO
      const artist = await ArtistService.createArtist(req.body);
      res.status(201).json(artist);
    } catch (error) {
      next(error);
    }
  }

  static async updateArtist(req: Request, res: Response, next: NextFunction) {
    try {
      await validateOrThrow(UpdateArtistDto, req.body);
      const artist = await ArtistService.updateArtist(req.params.id, req.body);
      res.status(201).json(artist);
    } catch (error) {
      next(error);
    }
  }
}

export default ArtistController;
