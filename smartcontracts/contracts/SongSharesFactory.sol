// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./SongSharesPool.sol";

contract SongSharesFactory {
    mapping(address => address) public getPool;
    address[] public allPools;

    event PoolCreated(address indexed songSharesToken, address indexed stablecoin, address pool);

    function createPool(address songSharesToken, address stablecoin) external returns (address pool) {
        require(songSharesToken != address(0), "Invalid SongShares address");
        require(stablecoin != address(0), "Invalid stablecoin address");
        require(getPool[songSharesToken] == address(0), "Pool already exists");
        // Deploy a new pool
        pool = address(new SongSharesPool(songSharesToken, stablecoin));
        getPool[songSharesToken] = pool;
        allPools.push(pool);

        emit PoolCreated(songSharesToken, stablecoin, pool);
    }

    function allPoolsLength() external view returns (uint256) {
        return allPools.length;
    }
}
