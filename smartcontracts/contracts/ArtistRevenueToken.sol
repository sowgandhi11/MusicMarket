// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ArtistRevenueToken is ERC20, Ownable {
    uint256 public totalRevenue; // Total revenue collected from NFTs
    
    mapping(address => uint256) public revenueSources; // Maps NFT contracts to revenue
    
    event RevenueAdded(address indexed source, uint256 amount);
    event RevenueDistributed(uint256 totalRevenue, uint256 totalSupply);
    
    constructor(
        string memory name, 
        string memory symbol, 
        uint256 initialSupply
    ) ERC20(name, symbol) Ownable(msg.sender) {  // Pass msg.sender to Ownable
        _mint(msg.sender, initialSupply * (10 ** decimals()));
    }
    
    // Function to add revenue from NFTs (song, concert, merchandise sales)
    function addRevenue(address source, uint256 amount) external onlyOwner {
        require(amount > 0, "Amount must be greater than zero");
        totalRevenue += amount;
        revenueSources[source] += amount;
        emit RevenueAdded(source, amount);
    }
    
    // Function to distribute revenue to token holders (future implementation)
    function distributeRevenue() external onlyOwner {
        require(totalSupply() > 0, "No tokens in circulation");
        require(totalRevenue > 0, "No revenue to distribute");
        
        uint256 revenuePerToken = totalRevenue / totalSupply();
        emit RevenueDistributed(totalRevenue, totalSupply());
        
        // Reset revenue (Distribution logic can be implemented with staking or claimable dividends)
        totalRevenue = 0;
    }
}
