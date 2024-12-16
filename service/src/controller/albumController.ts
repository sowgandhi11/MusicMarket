import express, { Request, Response, NextFunction } from 'express'; // Ensure imports from 'express'
import AlbumService from '../services/albumService';

const router = express.Router();

/**
 * Handle album deployment
 */
router.post('/deploy-album', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    //TODO: create DTO and validation on DTO
    const { transactionHash, name, symbol, signerAddress } = req.body;

  if (!transactionHash || !name || !symbol) {
    res.status(400).json({ error: 'transactionHash, name, and symbol are required' });
    return;
  }

  try {
    const album = await AlbumService.handleAlbumDeployment(transactionHash, name, symbol, signerAddress);
    res.status(201).json(album);
  } catch (error) {
    next(error);
  }
});

/**
 * Get contract details (ABI and bytecode)
 */
router.get('/contract-details', (req: Request, res: Response): void => {
  try {
    const { signerAddress } = req.query;
    if (!signerAddress || typeof signerAddress !== 'string') {
        res.status(400).json({ error: 'Signer address is required and must be a string' });
        return;
    }
    
    const contractDetails = AlbumService.getContractDetails(signerAddress);
    res.status(200).json(contractDetails);
  } catch (error) {
    console.error('Error fetching contract details:', error);
    res.status(500).json({ error: 'Failed to fetch contract details' });
  }
});

export default router;
