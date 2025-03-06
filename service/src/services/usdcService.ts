// import { ethers } from 'ethers';
// import { usdcContract } from '../config/providers';
// import { formatUnits } from '@ethersproject/units';  // Explicitly import the utility
//
// export const getUSDCDetails = async () => {
//     try {
//         const name = await usdcContract.name();
//         const symbol = await usdcContract.symbol();
//         const decimals = await usdcContract.decimals();
//         const totalSupply = await usdcContract.totalSupply();
//
//         return {
//             name,
//             symbol,
//             decimals: Number(decimals),  // Ensure decimals is a number
//             totalSupply: formatUnits(totalSupply, decimals),  // Converts BigInt to readable format
//             totalSupplyRaw: totalSupply.toString(),  // Convert BigInt to string for JSON serialization
//         };
//     } catch (error) {
//         console.error('Error fetching USDC details:', error);
//         throw new Error('Failed to fetch USDC details');
//     }
// };
//
// export const getUSDCBalance = async (walletAddress: string) => {
//     try {
//         // Ensure the address is checksummed correctly
//         const checksummedAddress = ethers.getAddress(walletAddress);
//
//         // Log the checksummed address to verify it's correct
//         console.log(`Checksummed address: ${checksummedAddress}`);
//
//         const balance = await usdcContract.balanceOf(checksummedAddress);
//         const decimals = await usdcContract.decimals();
//
//         return {
//             walletAddress: checksummedAddress,
//             balance: formatUnits(balance, decimals),  // Use formatUnits here too
//         };
//     } catch (error) {
//         console.error('Error fetching USDC balance:', error);
//         throw new Error('Failed to fetch USDC balance');
//     }
// };
