const { expect } = require("chai");
const { ethers } = require("hardhat");

const SONG_ID = 1;
const TOTAL_SHARES = 1000;
const ZERO_ADDRESS = ethers.constants.AddressZero;

describe("Album", function () {
  let album;
  let owner; // album owner (artist)
  let alice; // holds the minted song
  let bob; // unrelated account

  beforeEach(async function () {
    [owner, alice, bob] = await ethers.getSigners();
    const Album = await ethers.getContractFactory("Album");
    album = await Album.deploy("My New Album!", "MNA");
    await album.deployed();
  });

  describe("deployment", function () {
    it("sets the album name and symbol", async function () {
      expect(await album.name()).to.equal("My New Album!");
      expect(await album.symbol()).to.equal("MNA");
    });

    it("assigns ownership to the deployer", async function () {
      expect(await album.owner()).to.equal(owner.address);
    });
  });

  describe("mintSong", function () {
    it("lets the owner mint a song and emits SongMinted", async function () {
      await expect(album.connect(owner).mintSong(alice.address, SONG_ID))
        .to.emit(album, "SongMinted")
        .withArgs(alice.address, SONG_ID);
      expect(await album.ownerOf(SONG_ID)).to.equal(alice.address);
    });

    it("reverts when a non-owner tries to mint", async function () {
      await expect(
        album.connect(alice).mintSong(alice.address, SONG_ID)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });

    it("reverts when minting a songId that already exists", async function () {
      await album.connect(owner).mintSong(alice.address, SONG_ID);
      await expect(
        album.connect(owner).mintSong(bob.address, SONG_ID)
      ).to.be.revertedWith("ERC721: token already minted");
    });
  });

  describe("fractionalizeSong", function () {
    beforeEach(async function () {
      await album.connect(owner).mintSong(alice.address, SONG_ID);
    });

    it("locks the NFT in a new Fractional contract and mints all shares to the owner", async function () {
      await expect(
        album
          .connect(alice)
          .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES)
      ).to.emit(album, "SongFractionalized");

      const fractionalAddress = await album.fractionalOwnershipContracts(
        SONG_ID
      );
      expect(fractionalAddress).to.not.equal(ZERO_ADDRESS);

      // NFT is now custodied by the Fractional contract.
      expect(await album.ownerOf(SONG_ID)).to.equal(fractionalAddress);

      const fractional = await ethers.getContractAt(
        "Fractional",
        fractionalAddress
      );
      expect(await fractional.totalSupply()).to.equal(TOTAL_SHARES);
      expect(await fractional.balanceOf(alice.address)).to.equal(TOTAL_SHARES);
      expect(await fractional.albumContract()).to.equal(album.address);
      expect(await fractional.songTokenId()).to.equal(SONG_ID);
      // Album contract is the owner so it can burn on redeem.
      expect(await fractional.owner()).to.equal(album.address);
    });

    it("derives the fractional token name/symbol from the songId", async function () {
      await album
        .connect(alice)
        .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES);
      const fractional = await ethers.getContractAt(
        "Fractional",
        await album.fractionalOwnershipContracts(SONG_ID)
      );
      expect(await fractional.name()).to.equal("Song1");
      expect(await fractional.symbol()).to.equal("SNG1");
    });

    it("reverts when a non-owner of the song tries to fractionalize", async function () {
      await expect(
        album
          .connect(bob)
          .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES)
      ).to.be.revertedWith("Caller is not the owner");
    });

    it("prevents fractionalizing the same song twice", async function () {
      await album
        .connect(alice)
        .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES);
      // Once fractionalized the NFT is owned by the Fractional contract, so the
      // onlySongOwner modifier rejects the second call before the redundant
      // "Already fractionalized" guard is ever reached.
      await expect(
        album
          .connect(alice)
          .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES)
      ).to.be.revertedWith("Caller is not the owner");
    });
  });

  describe("redeem", function () {
    let fractional;

    beforeEach(async function () {
      await album.connect(owner).mintSong(alice.address, SONG_ID);
      await album
        .connect(alice)
        .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES);
      fractional = await ethers.getContractAt(
        "Fractional",
        await album.fractionalOwnershipContracts(SONG_ID)
      );
    });

    it("returns the NFT and burns all shares when the caller holds 100%", async function () {
      await expect(album.connect(alice).redeem(SONG_ID))
        .to.emit(album, "SongRedeemed")
        .withArgs(SONG_ID, alice.address);

      expect(await album.ownerOf(SONG_ID)).to.equal(alice.address);
      expect(await fractional.totalSupply()).to.equal(0);
      expect(await fractional.balanceOf(alice.address)).to.equal(0);
      // Tracking is cleared so the song can be fractionalized again.
      expect(await album.fractionalOwnershipContracts(SONG_ID)).to.equal(
        ZERO_ADDRESS
      );
    });

    it("reverts when the caller does not hold all shares", async function () {
      await fractional.connect(alice).transfer(bob.address, 1);
      await expect(
        album.connect(alice).redeem(SONG_ID)
      ).to.be.revertedWith("Caller does not own all shares");
    });

    it("reverts when redeeming a song that was never fractionalized", async function () {
      await expect(album.connect(alice).redeem(999)).to.be.revertedWith(
        "Not fractionalized"
      );
    });

    it("allows re-fractionalizing after a redeem", async function () {
      await album.connect(alice).redeem(SONG_ID);
      await expect(
        album
          .connect(alice)
          .fractionalizeSong("Song", "SNG", SONG_ID, TOTAL_SHARES)
      ).to.emit(album, "SongFractionalized");
    });
  });
});
