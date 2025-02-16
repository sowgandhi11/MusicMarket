// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract AlbumNFT is ERC721, Ownable {
    uint256 public nextTokenId;
    uint256 public streamPrice;
    uint256 public streamDuration = 1 days; // Default stream duration is 1 day
    address payable public revenueCollector; // 1 collector for Album
    mapping(uint256 => string) public songMetadata; 
    mapping(address => mapping(uint256 => uint256)) public streamAccess; 

    event SongNFTMinted(address indexed owner, uint256 indexed tokenId, string metadata);
    event SongStreamed(address indexed listener, uint256 indexed songId, uint256 amountPaid, uint256 expiresAt);

    constructor(
        string memory name, 
        string memory symbol, 
        address payable _revenueCollector, 
        uint256 _streamPrice
    ) ERC721(name, symbol) {
        revenueCollector = _revenueCollector;
        streamPrice = _streamPrice;
    }

    function mint(address to, string memory metadata) external onlyOwner {
        uint256 tokenId = nextTokenId;
        _safeMint(to, tokenId);
        songMetadata[tokenId] = metadata;
        emit SongNFTMinted(to, tokenId, metadata);
        nextTokenId++;
    }

    function updateRevenueCollector(address payable _newCollector) external onlyOwner {
        revenueCollector = _newCollector;
    }

    function updateStreamPrice(uint256 _newPrice) external onlyOwner {
        streamPrice = _newPrice;
    }

    function updateStreamDuration(uint256 _newDuration) external onlyOwner {
        streamDuration = _newDuration;
    }

    function streamSong(uint256 songId) external payable {
        require(_exists(songId), "Song does not exist");
        require(msg.value >= streamPrice, "Insufficient payment for streaming");

        uint256 expiresAt = block.timestamp + streamDuration;
        streamAccess[msg.sender][songId] = expiresAt;

        // Forward payment to RevenueCollector
        (bool success, ) = revenueCollector.call{value: msg.value}("");
        require(success, "Revenue forwarding failed");

        emit SongStreamed(msg.sender, songId, msg.value, expiresAt);
    }

    function canStreamSong(address user, uint256 songId) external view returns (bool) { // When streaming song -> first check if user has already pay for stream
        return streamAccess[user][songId] > block.timestamp;
    }

    receive() external payable {
        require(msg.value > 0, "Must send revenue");

        (bool success, ) = revenueCollector.call{value: msg.value}("");
        require(success, "Revenue forwarding failed");
    }
}
