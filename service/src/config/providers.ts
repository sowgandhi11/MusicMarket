import { ethers } from 'ethers';
import { provider } from '../web3Provider';

const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';

const USDC_ABI = [
    'function name() view returns (string)',
    'function symbol() view returns (string)',
    'function decimals() view returns (uint8)',
    'function totalSupply() view returns (uint256)',
    'function balanceOf(address owner) view returns (uint256)'
];

export const usdcContract = new ethers.Contract(USDC_ADDRESS, USDC_ABI, provider);

export const getUSDCDetails = async () => {
    try {
        const name = await usdcContract.name();
        const symbol = await usdcContract.symbol();
        const decimals = await usdcContract.decimals();
        const totalSupply = await usdcContract.totalSupply();

        return {
            name,
            symbol,
            decimals,
            totalSupply: ethers.formatUnits(totalSupply, decimals), // Convert to readable format
        };
    } catch (error) {
        console.error('Error fetching USDC details:', error);
        throw new Error('Failed to fetch USDC details');
    }
};

export const getUSDCBalance = async (walletAddress: string) => {
    try {
        const balance = await usdcContract.balanceOf(walletAddress);
        const decimals = await usdcContract.decimals();

        return {
            walletAddress,
            balance: ethers.formatUnits(balance, decimals),
        };
    } catch (error) {
        console.error('Error fetching USDC balance:', error);
        throw new Error('Failed to fetch USDC balance');
    }
};
