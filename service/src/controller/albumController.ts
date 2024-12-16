import express, { Request, Response } from 'express'; // Ensure imports from 'express'
import AlbumService from '../services/albumService';

const router = express.Router();

/**
 * Handle album deployment
 */
router.post('/deploy-album', async (req: Request, res: Response): Promise<void> => {
  const { transactionHash, name, symbol } = req.body;

  if (!transactionHash || !name || !symbol) {
    res.status(400).json({ error: 'transactionHash, name, and symbol are required' });
    return;
  }

  try {
    const album = await AlbumService.handleAlbumDeployment(transactionHash, name, symbol);
    res.status(201).json(album);
  } catch (error) {
    console.error('Error handling album deployment:', error);
    res.status(500).json({ error: 'Failed to deploy album' });
  }
});

/**
 * Get contract details (ABI and bytecode)
 */
router.get('/contract-details', (req: Request, res: Response): void => {
  try {
    const contractDetails = AlbumService.getContractDetails();
    res.status(200).json(contractDetails);
  } catch (error) {
    console.error('Error fetching contract details:', error);
    res.status(500).json({ error: 'Failed to fetch contract details' });
  }
});

export default router;
