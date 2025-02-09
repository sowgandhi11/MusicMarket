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
    ) ERC20(name, symbol) Ownable(msg.sender) {  
        _mint(msg.sender, initialSupply * (10 ** decimals())); 
    }
    
    // Add revenue from NFTs (song, concert, merchandise sales)
    function addRevenue(address source, uint256 amount) external onlyOwner {
        require(amount > 0, "Amount must be greater than zero");
        totalRevenue += amount;
        revenueSources[source] += amount;
        emit RevenueAdded(source, amount);
    }
    
    // TODO: Distribute revenue to token holders based on their holdings
    function distributeRevenue() external onlyOwner {
        require(totalSupply() > 0, "No tokens in circulation");
        require(totalRevenue > 0, "No revenue to distribute");
        
        uint256 revenuePerToken = totalRevenue / totalSupply();
        emit RevenueDistributed(totalRevenue, totalSupply());
        
        // Reset revenue after distribution
        totalRevenue = 0;
    }
}
