// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "./Fractional.sol";

contract Album is ERC721, Ownable, ReentrancyGuard {

    mapping(uint256 => address) public fractionalOwnershipContracts;     // Mapping to track fractional ownership contracts for each token

    /// @dev Emitted when a new Song NFT is minted.
    event SongMinted(address indexed to, uint256 indexed songId);

    /// @dev Emitted when a Song NFT is locked and fractionalized into ERC20 shares.
    event SongFractionalized(
        uint256 indexed songId,
        address indexed fractionalContract,
        address indexed owner,
        uint256 totalShares
    );

    /// @dev Emitted when all shares are burned and the underlying Song NFT is redeemed.
    event SongRedeemed(uint256 indexed songId, address indexed redeemer);

    constructor(string memory albumName_, string memory albumSymbol_ ) ERC721(albumName_, albumSymbol_) {}

    modifier onlySongOwner(uint256 songId) {
        require(msg.sender == ownerOf(songId), "Caller is not the owner");
        _;
    }

    /**
     * @dev Mint a new ERC721 Song token. Restricted to the album owner (the artist).
     * @param to Recipient of the newly minted Song NFT.
     * @param songId Song ID to mint.
     */
    function mintSong(address to, uint256 songId) external onlyOwner {
        _mint(to, songId);
        emit SongMinted(to, songId);
    }

    /**
     * @dev Lock an ERC721 Song NFT and create an ERC20 contract for fractional ownership of the song NFT.
     * @param songName Song name to fractionalize.
     * @param songSymbol Song symbol to fractionalize.
     * @param songId Song ID to fractionalize.
     * @param totalShares Total number of fractional shares to create.
     */
    function fractionalizeSong(string calldata songName, string calldata songSymbol, uint256 songId, uint256 totalShares) external nonReentrant onlySongOwner(songId){
        require(fractionalOwnershipContracts[songId] == address(0), "Already fractionalized");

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
        _transfer(msg.sender, address(fractionalToken), songId);

        // Track the fractional ownership contract
        fractionalOwnershipContracts[songId] = address(fractionalToken);

        emit SongFractionalized(songId, address(fractionalToken), msg.sender, totalShares);
    }

    /**
     * @dev Redeem the underlying Song NFT by burning all of its fractional shares.
     *      The caller must hold 100% of the fractional supply.
     * @param songId Song ID to redeem.
     */
    function redeem(uint256 songId) external nonReentrant {
        address fractionalContract = fractionalOwnershipContracts[songId];
        require(fractionalContract != address(0), "Not fractionalized");

        Fractional fractionalToken = Fractional(fractionalContract);

        uint256 userBalance = fractionalToken.balanceOf(msg.sender);
        uint256 totalSupply = fractionalToken.totalSupply();
        require(userBalance == totalSupply, "Caller does not own all shares");

        // Effects: clear tracking before external interactions (checks-effects-interactions).
        fractionalOwnershipContracts[songId] = address(0);

        // Burn all shares, then return the NFT. The NFT is custodied by the
        // Fractional contract, so it must be the `from` address of the transfer.
        fractionalToken.burn(msg.sender, totalSupply);
        _transfer(fractionalContract, msg.sender, songId);

        emit SongRedeemed(songId, msg.sender);
    }
}

