Using NAME_TBD


# Deploying a Contract to Hardhat Local Node

## Step 1: Start the Hardhat Node

Start the Hardhat local blockchain by running:

```bash
npx hardhat node
```

This will launch a local Ethereum blockchain with predefined accounts and private keys. The output will look something like this:

Accounts
========
0x5FbDB2315678afecb367f032d93F642f64180aa3 (1000 ETH)
...
Private Keys
==================
0x8ffcac88264f02a23b95219e4d96bc3c59c3d2e98f2857b09b59c0dc3b3d7cd1
...

## Step 2: Deploy the contract
Run the deployment script and target the local Hardhat network:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

## Step 3: Verify Deployment

After running the script, the deployed contract address will appear in the console output:

```bash
Album deployed to: 0xYourDeployedContractAddress
```

You can now interact with the contract using the Hardhat console or scripts.

## Step 4: Interact with the Contract in the Console

Launch the Hardhat console

```bash
npx hardhat console --network localhost
```

Suggested interactions in the console: 

```bash
// Attach to the deployed contract
const album = await ethers.getContractAt("Album", "0xYourDeployedContractAddress");

// Call a function, e.g., mint a song
await album.mintSong("0xRecipientAddress", 1);

// Verify ownership
const owner = await album.ownerOf(1);
console.log(`Owner of token 1: ${owner}`);

// To exit console
.exit
```