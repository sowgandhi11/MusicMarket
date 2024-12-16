import { ethers } from 'ethers';
import { loadAbi } from '../utils/loadAbi';
import { AppDataSource } from '../app';
import { Repository } from 'typeorm';
import Album from '../entities/album.entity';
import { HttpError } from '../utils/errorHandler';

// Initialize repositories
let albumRepository: Repository<Album>;
(async () => {
  try {
    if (!AppDataSource.isInitialized) {
      console.log('Initializing AppDataSource...');
      await AppDataSource.initialize();
    }
    albumRepository = AppDataSource.getRepository(Album);
    console.log('Album repository initialized successfully');
  } catch (error) {
    console.error('Error initializing repository:', error);
    process.exit(1);
  }
})();

const provider = new ethers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC_URL);

class AlbumService {
    /**
     * Monitor the transaction and create album in the database once confirmed.
     * @param transactionHash - The transaction hash of the album deployment.
     * @param name - Album name.
     * @param symbol - Album symbol.
     * @returns The created album entity.
     */
    static async handleAlbumDeployment(transactionHash: string, name: string, symbol: string): Promise<Album> {
        try {
            console.log('Waiting for transaction to be mined:', transactionHash);
            const receipt = await provider.waitForTransaction(transactionHash);

            if (!receipt) {
                throw new Error(`Transaction receipt not found for hash: ${transactionHash}`);
            }
            if (!receipt.contractAddress) {
                throw new Error('Contract address not found in transaction receipt');
            }

            console.log('Contract deployed at address:', receipt.contractAddress);
            console.log('Creating the album in the database');
            const newAlbum = albumRepository.create({
                name,
                symbol,
                contractAddress: receipt.contractAddress,
            });

            await albumRepository.save(newAlbum);
            console.log('Album saved in the database:', newAlbum);
            return newAlbum;
        } catch (error) {
            console.error('Error handling album deployment:', error);
            throw new HttpError(500, 'Failed to handle album deployment');
        }
    }

    /**
     * Get ABI and Bytecode of the Album contract
     * @returns An object containing the ABI and bytecode
     */
    static getContractDetails(): { abi: any; bytecode: string } {
        try {
            const contractName = 'Album';
            const { abi, bytecode } = loadAbi(contractName);
            return { abi, bytecode };
        } catch (error) {
            console.error('Error loading contract details:', error);
            throw new Error('Failed to load contract details');
        }
    }
}

export default AlbumService;
