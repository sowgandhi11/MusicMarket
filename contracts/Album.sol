// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./SongShares.sol";

contract Album is ERC721URIStorage, ReentrancyGuard {
    uint256 private nextTokenId; // Tracks the next song's token ID
    mapping(uint256 => address) private songToShares; // Maps song NFT to its fractional shares contract
    mapping(uint256 => Song) private songMapping; // Maps tokenId to its name & symbol
    mapping(bytes32 => uint256) private songIdMapping; // Maps song hash to tokenId

    struct Song {
        string name;
        string symbol;
    }

    event SongMinted(uint256 indexed tokenId, address indexed owner, string metadataURI);
    event SharesCreated(uint256 indexed tokenId, address indexed shareTokenAddress, uint256 totalShares);

    constructor(string memory albumName, string memory albumSymbol)
    ERC721(albumName, albumSymbol)
    {}

    // Mint a new song NFT in the album
    function mintSong(string memory metadataURI, string memory name, string memory symbol) external returns(uint256 tokenId){
        //Todo: only owner should mint songs
        tokenId = nextTokenId;
        nextTokenId++;
        _mint(msg.sender, tokenId);
        _setTokenURI(tokenId, metadataURI);

        songMapping[tokenId] = Song(name, symbol);
        bytes32 songHash = keccak256(abi.encodePacked(name, symbol));
        songIdMapping[songHash] = tokenId;

        emit SongMinted(tokenId, msg.sender, metadataURI);
    }

    // Create fractional shares for a song
    function createFractionalShares(
        uint256 tokenId,
        uint256 totalShares
    ) external nonReentrant {
        // require(_exists(tokenId), "Token ID does not exist"); todo fix
        require(ownerOf(tokenId) == msg.sender, "Caller is not the owner of the song");
        require(songToShares[tokenId] == address(0), "Shares already created for this song");

        // Create a new SongShares contract for the song
        string memory name = songMapping[tokenId].name;
        string memory symbol = songMapping[tokenId].symbol;
        SongShares shares = new SongShares(name, symbol, address(this));
        shares.mint(msg.sender, totalShares); //todo: who should shares go to

        // Map the song to its fractional shares contract
        songToShares[tokenId] = address(shares);

        emit SharesCreated(tokenId, address(shares), totalShares);
    }

    // Get the fractional shares contract for a song
    function getFractionalShares(uint256 tokenId) external view returns (address) {
        return songToShares[tokenId];
    }

    function getSongId(string memory name, string memory symbol) external view returns (uint256) {
        bytes32 songHash = keccak256(abi.encodePacked(name, symbol));
        return songIdMapping[songHash];
    }

}
