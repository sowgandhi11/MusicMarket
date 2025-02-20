// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract RevenueCollector is ReentrancyGuard {
    address payable public revenueTokenContract;
    address public owner;

    event RevenueReceived(address indexed from, uint256 amount);
    event RevenueForwarded(address indexed revenueToken, uint256 amount);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    constructor(address payable _revenueTokenContract) {
        revenueTokenContract = _revenueTokenContract;
        owner = msg.sender;
    }

    receive() external payable nonReentrantg{
        require(msg.value > 0, "Must send revenue");
        emit RevenueReceived(msg.sender, msg.value);

        (bool success, ) = revenueTokenContract.call{value: msg.value}(""); // Forward revenue to ArtistRevenueToken contract
        require(success, "Revenue forwarding failed");

        emit RevenueForwarded(revenueTokenContract, msg.value);
    }

    function updateRevenueToken(address payable _newRevenueToken) external onlyOwner {
        revenueTokenContract = _newRevenueToken;
    }
}
