import * as fs from 'fs';
import * as path from 'path';

/**
 * Loads the ABI from a JSON file in the specified folder structure.
 * @param contractName - Name of the contract (e.g., "Album")
 * @returns The ABI object
 * @throws Error if the ABI file cannot be found or read
 */
export const loadAbi = (contractName: string): any => {
  try {
    const abiPath = path.join(
      __dirname,
      '../../smartcontracts/artifacts/contracts',
      `${contractName}.sol`,
      `${contractName}.json`
    );

    if (!fs.existsSync(abiPath)) {
      throw new Error(`ABI file for contract "${contractName}" not found at ${abiPath}`);
    }

    const abiFile = fs.readFileSync(abiPath, 'utf8');
    const parsedJson = JSON.parse(abiFile);

    if (!parsedJson.abi) {
      throw new Error(`ABI not found in "${abiPath}"`);
    }

    return parsedJson.abi;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error loading ABI:', error.message);
    } else {
      console.error('Unknown error occurred:', error);
    }
    throw error;
  }
};
