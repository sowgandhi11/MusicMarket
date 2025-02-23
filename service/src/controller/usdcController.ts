import { Request, Response } from 'express';
import { getUSDCBalance, getUSDCDetails } from '../service/usdcService';

export const fetchUSDCDetails = async (req: Request, res: Response) => {
    try {
        const details = await getUSDCDetails();
        res.json(details);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const fetchUSDCBalance = async (req: Request<{ address: string }>, res: Response) => {
    const { address } = req.params;

    if (!address) {
        return res.status(400).json({ error: 'Wallet address is required' });
    }

    try {
        const balance = await getUSDCBalance(address);
        res.json(balance);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
