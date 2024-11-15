const hre = require("hardhat");

async function main() {
  await hre.run("compile");

  const Album = await hre.ethers.getContractFactory("Album");
  const album = await Album.deploy("My New Album!", "MNA");
  await album.deployed();

  console.log(`Album deployed to: ${album.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
