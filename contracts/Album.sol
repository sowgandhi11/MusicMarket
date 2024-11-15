// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "./Fractional.sol";

contract Album is ERC721, Ownable, ReentrancyGuard {

    mapping(uint256 => address) public fractionalOwnershipContracts;     // Mapping to track fractional ownership contracts for each token

    constructor(string memory albumName_, string memory albumSymbol_ ) ERC721(albumName_, albumSymbol_) {}

    modifier onlyTokenOwner(uint256 tokenId) {
        require(msg.sender == ownerOf(tokenId), "Caller is not the owner");
        _;
    }

    /**
     * @dev Mint a new ERC721 Song token.
     * @param tokenId Token ID to mint.
     */
    function mintSong(address to, uint256 tokenId) external onlyTokenOwner(tokenId) {
        _mint(to, tokenId);
    }

    /**
     * @dev Lock an ERC721 Song NFT and create an ERC20 contract for fractional ownership of the song NFT.
     * @param songName Song name to fractionalize.
     * @param songSymbol Song symbol to fractionalize.
     * @param songId Song ID to fractionalize.
     * @param totalShares Total number of fractional shares to create.
     */
    function fractionalizeSong(string songName, string songSymbol, uint256 songId, uint256 totalShares) external nonReentrant onlyTokenOwner(tokenId){
        require(fractionalOwnershipContracts[tokenId] == address(0), "Already fractionalized");

        // Deploy the Fractional ERC20 contract for fractional ownership
        Fractional fractionalToken = new Fractional(
            address(this), // Album contract address
            songId, // Song Token ID
            string(abi.encodePacked(songName, Strings.toString(songId))),
            string(abi.encodePacked(songSymbol, Strings.toString(songId))),
            totalShares,
            msg.sender
        ); 

        // Transfer the NFT to the fractional token contract
        _transfer(msg.sender, address(fractionalToken), tokenId);

        // Track the fractional ownership contract
        fractionalOwnershipContracts[tokenId] = address(fractionalToken);
    }

    /**
     * @dev Redeem the NFT by burning fractional shares.
     * @param tokenId Token ID to redeem.
     */
    function redeem(uint256 tokenId) external nonReentrant {
        address fractionalContract = fractionalOwnershipContracts[tokenId];
        require(fractionalContract != address(0), "Not fractionalized");

        Fractional fractionalToken = Fractional(fractionalContract);

        uint256 userBalance = fractionalToken.balanceOf(msg.sender);
        uint256 totalSupply = fractionalToken.totalSupply();

        require(userBalance == totalSupply, "Caller does not own all shares");

        // Burn all shares and transfer NFT back
        fractionalToken.burn(msg.sender, totalSupply);
        _transfer(address(this), msg.sender, tokenId);

        // Clear fractional ownership tracking
        fractionalOwnershipContracts[tokenId] = address(0);
    }
}

