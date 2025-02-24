import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

if (!process.env.PRIVATE_KEY) {
    throw new Error("PRIVATE_KEY is missing in environment variables");
}

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

export { provider, wallet };