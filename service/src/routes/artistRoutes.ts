import { Router } from 'express';
import ArtistController from '../controller/artistController';

const artistRoutes: Router = Router();

// Define routes and attach controller methods
artistRoutes.get('/artists', ArtistController.getAllArtists);
artistRoutes.get('/artists/:id', ArtistController.getArtistById);
artistRoutes.post('/artists', ArtistController.createArtist);
artistRoutes.put('/artists/:id', ArtistController.updateArtist);

export default artistRoutes;
