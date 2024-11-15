// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./ERC721.sol";
import "./ERC20.sol";

contract FractionalNFT {
    ERC721 public nftContract;
    uint256 public nftTokenId;
    ERC20 public fractionalToken;
    bool public isFractionalized;

    address public owner;

    constructor(
        address _nftContractAddress,
        uint256 _nftTokenId,
        string memory _tokenName,
        string memory _tokenSymbol,
        uint256 _totalShares
    ) {
        nftContract = ERC721(_nftContractAddress);
        nftTokenId = _nftTokenId;
        owner = msg.sender;

        // Transfer the NFT to this contract
        nftContract.transferFrom(msg.sender, address(this), nftTokenId);

        // Create the ERC-20 fractional token
        fractionalToken = new ERC20(_tokenName, _tokenSymbol, _totalShares, msg.sender);

        isFractionalized = true;
    }


}
