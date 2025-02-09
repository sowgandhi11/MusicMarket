// SPDX-License-Identifier: MIT

pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract ArtistRevenueToken is ERC20, Ownable {
    
    struct Snapshot {
        uint256 id;
        uint256 totalSupply;
        uint256 totalRevenue;
        mapping(address => uint256) balances;
    }

    uint256 private _currentSnapshotId;
    mapping(uint256 => Snapshot) private _snapshots;
    mapping(address => bool) private _holderExists;
    mapping(address => uint256) public revenueSources;
    address[] public allTokenHolders;
    mapping(address => mapping(uint256 => bool)) public claimedRevenue;

    event SnapshotCreated(uint256 id);
    event RevenueAdded(address indexed source, uint256 amount);
    event RevenueDistributed(uint256 snapshotId, uint256 totalRevenue);
    event RevenueClaimed(address indexed user, uint256 amount, uint256 snapshotId);

    constructor(string memory name, string memory symbol, uint256 initialSupply)
        ERC20(name, symbol) Ownable(msg.sender)
    {
        _mint(msg.sender, initialSupply * (10 ** decimals()));
        _addHolder(msg.sender);
    }

    function addRevenue(address source) external payable onlyOwner {
        require(msg.value > 0, "Revenue must be greater than zero");
        revenueSources[source] += msg.value;
        emit RevenueAdded(source, msg.value);
    }

    function balanceOfAt(address account, uint256 snapshotId) public view returns (uint256) {
        require(snapshotId > 0 && snapshotId <= _currentSnapshotId, "Invalid snapshot ID");
        return _snapshots[snapshotId].balances[account];
    }

    function totalSupplyAt(uint256 snapshotId) public view returns (uint256) {
        require(snapshotId > 0 && snapshotId <= _currentSnapshotId, "Invalid snapshot ID");
        return _snapshots[snapshotId].totalSupply;
    }

    function distributeRevenue() external onlyOwner {
        require(totalSupply() > 0, "No tokens in circulation");
        require(address(this).balance > 0, "No revenue to distribute");
        
        uint256 snapshotId = _createSnapshot();
        emit RevenueDistributed(snapshotId, address(this).balance);

        for (uint256 i = 0; i < allTokenHolders.length; i++) {
            address holder = allTokenHolders[i];
            uint256 userBalanceAtSnapshot = balanceOfAt(holder, snapshotId);
            if (userBalanceAtSnapshot == 0) continue;

            uint256 claimable = (userBalanceAtSnapshot * _snapshots[snapshotId].totalRevenue) / totalSupplyAt(snapshotId);
            if (claimable > 0) {
                claimedRevenue[holder][snapshotId] = true;
                payable(holder).transfer(claimable);
                emit RevenueClaimed(holder, claimable, snapshotId);
            }
        }
    }

    function _addHolder(address account) internal {
        if (!_holderExists[account] && balanceOf(account) > 0) {
            _holderExists[account] = true;
            allTokenHolders.push(account);
        }
    }

    function _removeHolderIfEmpty(address account) internal {
        if (_holderExists[account] && balanceOf(account) == 0) {
            _holderExists[account] = false;
            for (uint256 i = 0; i < allTokenHolders.length; i++) {
                if (allTokenHolders[i] == account) {
                    allTokenHolders[i] = allTokenHolders[allTokenHolders.length - 1];
                    allTokenHolders.pop();
                    break;
                }
            }
        }
    }

    function _transfer(address from, address to, uint256 amount) internal override {
        super._transfer(from, to, amount);
        _addHolder(to);
        _removeHolderIfEmpty(from);
    }

    function _mint(address account, uint256 amount) internal override {
        super._mint(account, amount);
        _addHolder(account);
    }

    function _burn(address account, uint256 amount) internal override {
        super._burn(account, amount);
        _removeHolderIfEmpty(account);
    }

    function _createSnapshot() internal returns (uint256) {
        _currentSnapshotId++;
        Snapshot storage newSnapshot = _snapshots[_currentSnapshotId];
        newSnapshot.id = _currentSnapshotId;
        newSnapshot.totalSupply = totalSupply();
        newSnapshot.totalRevenue = address(this).balance;

        for (uint256 i = 0; i < allTokenHolders.length; i++) {
            address holder = allTokenHolders[i];
            newSnapshot.balances[holder] = balanceOf(holder);
        }

        emit SnapshotCreated(_currentSnapshotId);
        return _currentSnapshotId;
    }

    receive() external payable {}
}