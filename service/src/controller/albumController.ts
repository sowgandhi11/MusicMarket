import express, { Request, Response, NextFunction } from 'express'; // Ensure imports from 'express'
import AlbumService from '../services/albumService';
import { DeployAlbumDto } from '../dtos/deployAlbum.dto';
import { validateOrThrow } from '../utils/dtoValidation';

const router = express.Router();

/**
 * Handle album deployment
 */
router.post('/deploy-album', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await validateOrThrow(DeployAlbumDto, req.body); // Validate DTO
    const album = await AlbumService.handleAlbumDeployment(req.body);
    res.status(201).json(album);
  } catch (error) {
    next(error);
  }
});

/**
 * Get contract details (ABI and bytecode)
 */
router.get('/contract-details', (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { signerAddress } = req.query;
    if (!signerAddress || typeof signerAddress !== 'string') {
        res.status(400).json({ error: 'Signer address is required and must be a string' });
        return;
    }

    const contractDetails = AlbumService.getContractDetails(signerAddress);
    res.status(200).json(contractDetails);
  } catch (error) {
    next(error);
  }
});

export default router;
