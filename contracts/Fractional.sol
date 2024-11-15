// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Fractional is ERC20, Ownable {
    address public albumContract; // Album Contract Address
    uint256 public songTokenId; // NFT (Song) in album Contract that is being fractionalized

    constructor(
        address _albumContract,
        uint256 _tokenId,
        string memory name,
        string memory symbol,
        uint256 totalShares,
        address initialOwner
    ) ERC20(name, symbol) {
        albumContract = _albumContract;
        songTokenId = _tokenId;

        _mint(initialOwner, totalShares); // Mint all fractional shares to the initial owner
    }

    /**
     * @dev Burn tokens from a specific account.
     * @param account Address to burn tokens from.
     * @param amount Amount of tokens to burn.
     */
    function burn(address account, uint256 amount) external onlyOwner {
        _burn(account, amount);
    }
}
