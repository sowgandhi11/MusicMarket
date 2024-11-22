// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "./SongShares.sol";

contract Album is ERC721URIStorage, ReentrancyGuard {
    uint256 public nextTokenId; // Tracks the next song's token ID
    mapping(uint256 => address) public songToShares; // Maps song NFT to its fractional shares contract

    event SongMinted(uint256 indexed tokenId, address indexed owner, string metadataURI);
    event SharesCreated(uint256 indexed tokenId, address indexed shareTokenAddress, uint256 totalShares);

    constructor(string memory albumName, string memory albumSymbol)
        ERC721(albumName, albumSymbol)
    {}

    // Mint a new song NFT in the album
    function mintSong(string memory metadataURI) external {
        uint256 tokenId = nextTokenId;
        nextTokenId++;
        _mint(msg.sender, tokenId);
        _setTokenURI(tokenId, metadataURI);

        emit SongMinted(tokenId, msg.sender, metadataURI);
    }

    // Create fractional shares for a song
    function createFractionalShares(
        uint256 tokenId,
        string memory name,
        string memory symbol,
        uint256 totalShares
    ) external nonReentrant {
        require(_exists(tokenId), "Token ID does not exist");
        require(ownerOf(tokenId) == msg.sender, "Caller is not the owner of the song");
        require(songToShares[tokenId] == address(0), "Shares already created for this song");

        // Create a new SongShares contract for the song
        SongShares shares = new SongShares(name, symbol);
        shares.mint(msg.sender, totalShares);

        // Map the song to its fractional shares contract
        songToShares[tokenId] = address(shares);

        emit SharesCreated(tokenId, address(shares), totalShares);
    }

    // Get the fractional shares contract for a song
    function getFractionalShares(uint256 tokenId) external view returns (address) {
        return songToShares[tokenId];
    }
}
