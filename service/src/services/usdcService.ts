import { ethers } from 'ethers';

// Public Ethereum RPC (Alchemy Free Endpoint)
const provider = new ethers.JsonRpcProvider('https://eth-mainnet.alchemyapi.io/v2/demo');

// USDC Contract Address (Ethereum Mainnet)
const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48';

// Minimal ERC-20 ABI for Read Functions
const USDC_ABI = [
    'function name() view returns (string)',
    'function symbol() view returns (string)',
    'function decimals() view returns (uint8)',
    'function totalSupply() view returns (uint256)',
    'function balanceOf(address owner) view returns (uint256)'
];

// Create Contract Instance
const usdcContract = new ethers.Contract(USDC_ADDRESS, USDC_ABI, provider);

// Function to Fetch Data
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
