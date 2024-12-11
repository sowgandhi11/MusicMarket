import { Router } from 'express';
import ArtistController from '../controller/artistController';

const artistRoutes: Router = Router();

// Define routes and attach controller methods
artistRoutes.get('/', ArtistController.getAllArtists);
artistRoutes.get('/:id', ArtistController.getArtistById);
artistRoutes.post('/', ArtistController.createArtist);
artistRoutes.put('/:id', ArtistController.updateArtist);

export default artistRoutes;
