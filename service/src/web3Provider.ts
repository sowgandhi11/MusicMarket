import { ethers } from 'ethers';
import dotenv from 'dotenv';
import fs from "fs";

dotenv.config();

console.log("DEBUG: Starting web3Provider...");

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// TO READ PRIVATE KEY FROM FILE NODE FOR USE IN APP
// LEAVING OFF CURRENTLY
// Verify if the private key file exists
// const privateKeyPath = "/app/hardhat_data/hardhat_private_key.env";
// console.log(`DEBUG: Checking for private key file at ${privateKeyPath}`);
//
// if (!fs.existsSync(privateKeyPath)) {
//     console.error("ERROR: Hardhat private key file not found!");
//     throw new Error("Hardhat private key file not found");
// }
//
// console.log("DEBUG: Found private key file, reading...");
//
// const fileContents = fs.readFileSync(privateKeyPath, "utf-8").trim();
// console.log(`DEBUG: File contents: ${fileContents}`);
//
// const privateKey = fileContents.split("=")[1]?.trim();
//
// if (!privateKey) {
//     console.error(`ERROR: Failed to extract private key from ${privateKeyPath}: ${fileContents}`);
//     throw new Error(`Failed to extract private key from ${privateKeyPath}`);
// }

// console.log("DEBUG: Successfully loaded private key.");

// const wallet = new ethers.Wallet(privateKey, provider);

// export { provider, wallet };
export { provider };