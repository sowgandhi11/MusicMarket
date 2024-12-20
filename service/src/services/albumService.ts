import { ethers } from 'ethers';
import { loadAbi } from '../utils/loadAbi';
import { AppDataSource } from '../datasource';
import { Repository } from 'typeorm';
import ArtistService from './artistService';
import Album from '../entities/album.entity';
import Artist from '../entities/artist.entity';
import { HttpError } from '../utils/errorHandler';
import { DeployAlbumDto } from '../dtos/deployAlbum.dto';

// Initialize repositories
let albumRepository: Repository<Album>;
let artistRepository: Repository<Artist>;

(async () => {
  try {
    if (!AppDataSource.isInitialized) {
      console.log('Initializing AppDataSource...');
      await AppDataSource.initialize();
    }
    albumRepository = AppDataSource.getRepository(Album);
    artistRepository = AppDataSource.getRepository(Artist);
    console.log('Repositories initialized successfully');
  } catch (error) {
    console.error('Error initializing repositories:', error);
    process.exit(1);
  }
})();

const provider = new ethers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC_URL);

class AlbumService {
    /**
   * Handle album deployment, monitor transaction, and persist album in the database.
   * @param transactionHash - The transaction hash of the album deployment.
   * @param name - Album name.
   * @param symbol - Album symbol.
   * @param signerAddress - The signer's wallet address.
   * @returns The created album entity.
   */
    static async handleAlbumDeployment(
        data: DeployAlbumDto
    ): Promise<Album> {
        const transactionHash = data.transactionHash;
        const name = data.name;
        const signerAddress = data.signerAddress;
        const symbol = data.symbol;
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

            const artist = await ArtistService.verifyArtist(signerAddress);
            console.log('Artist verified:', artist);

            const newAlbum = albumRepository.create({
                name,
                symbol,
                contractAddress: receipt.contractAddress,
                artist,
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
    static async getContractDetails(signerAddress: string): Promise<{ abi: any; bytecode: string }> {
        try {
            // Verify the artist exists
            const artist = await ArtistService.verifyArtist(signerAddress);
            console.log('Artist verified:', artist);

            // Load contract details
            const contractName = 'Album';
            const { abi, bytecode } = loadAbi(contractName);
            return { abi, bytecode };
        } catch (error) {
            console.error('Error loading contract details or verifying artist:', error);
            throw new Error('Failed to load contract details or verify artist');
        }
      }
}

export default AlbumService;
