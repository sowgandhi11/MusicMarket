import express from 'express';
import { fetchUSDCDetails, fetchUSDCBalance } from '../controller/usdcController';

const router = express.Router();

router.get('/usdc/balance/:address', (req: Request<{ address: string }>, res: Response) => {
  return fetchUSDCBalance(req, res);
});

router.get('/usdc', fetchUSDCDetails);

export default router;
