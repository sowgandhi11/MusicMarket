// import { Request, Response } from 'express';
// import { getUSDCBalance, getUSDCDetails } from '../services/usdcService';
//
//
// export const fetchUSDCBalance = async (req: Request<{ address: string }>, res: Response): Promise<void> => {
//     try {
//         const { address } = req.params;
//         if (!address) {
//             res.status(400).json({ error: 'Wallet address is required' });
//             return;
//         }
//
//         const balance = await getUSDCBalance(address);
//         res.json({ balance });
//     } catch (error: any) {
//         res.status(500).json({ error: error.message || 'Internal Server Error' });
//     }
// };
//
// export const fetchUSDCDetails = async (req: Request, res: Response) => {
//     try {
//         const details = await getUSDCDetails();
//         res.json(details);
//     } catch (error: any) {
//         res.status(500).json({ error: error.message });
//     }
// };