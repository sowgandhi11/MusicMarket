// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract SongSharesPool is ReentrancyGuard {
    address public songSharesToken;
    address public stablecoin;

    uint256 public reserveSongShares;
    uint256 public reserveStablecoin;

    event LiquidityAdded(address indexed provider, uint256 songSharesAmount, uint256 stablecoinAmount);
    event LiquidityRemoved(address indexed provider, uint256 songSharesAmount, uint256 stablecoinAmount);
    event Swap(address indexed trader, uint256 inputAmount, uint256 outputAmount, bool isBuyingSongShares);

    constructor(address _songSharesToken, address _stablecoin) {
        songSharesToken = _songSharesToken;
        stablecoin = _stablecoin;
    }

    // Add liquidity to the pool
    function addLiquidity(uint256 songSharesAmount, uint256 stablecoinAmount) external nonReentrant {
        require(songSharesAmount > 0 && stablecoinAmount > 0, "Invalid amounts");

        // Transfer tokens to the pool
        IERC20(songSharesToken).transferFrom(msg.sender, address(this), songSharesAmount);
        IERC20(stablecoin).transferFrom(msg.sender, address(this), stablecoinAmount);

        // Update reserves
        reserveSongShares += songSharesAmount;
        reserveStablecoin += stablecoinAmount;

        emit LiquidityAdded(msg.sender, songSharesAmount, stablecoinAmount);
    }

    // Remove liquidity from the pool
    function removeLiquidity(uint256 liquidity) external nonReentrant {
        require(liquidity > 0, "Invalid liquidity");

        uint256 songSharesToReturn = (liquidity * reserveSongShares) / (reserveSongShares + reserveStablecoin);
        uint256 stablecoinToReturn = (liquidity * reserveStablecoin) / (reserveSongShares + reserveStablecoin);

        // Update reserves
        reserveSongShares -= songSharesToReturn;
        reserveStablecoin -= stablecoinToReturn;

        // Transfer tokens back to the provider
        IERC20(songSharesToken).transfer(msg.sender, songSharesToReturn);
        IERC20(stablecoin).transfer(msg.sender, stablecoinToReturn);

        emit LiquidityRemoved(msg.sender, songSharesToReturn, stablecoinToReturn);
    }

    // Swap tokens
    function swap(uint256 inputAmount, bool isBuyingSongShares) external nonReentrant {
        require(inputAmount > 0, "Invalid input amount");

        uint256 outputAmount;
        if (isBuyingSongShares) {
            // Calculate SongShares output amount based on constant product formula
            outputAmount = getAmountOut(inputAmount, reserveStablecoin, reserveSongShares);

            // Transfer stablecoin from trader and SongShares to trader
            IERC20(stablecoin).transferFrom(msg.sender, address(this), inputAmount);
            IERC20(songSharesToken).transfer(msg.sender, outputAmount);

            // Update reserves
            reserveStablecoin += inputAmount;
            reserveSongShares -= outputAmount;
        } else {
            // Calculate stablecoin output amount based on constant product formula
            outputAmount = getAmountOut(inputAmount, reserveSongShares, reserveStablecoin);

            // Transfer SongShares from trader and stablecoin to trader
            IERC20(songSharesToken).transferFrom(msg.sender, address(this), inputAmount);
            IERC20(stablecoin).transfer(msg.sender, outputAmount);

            // Update reserves
            reserveSongShares += inputAmount;
            reserveStablecoin -= outputAmount;
        }

        emit Swap(msg.sender, inputAmount, outputAmount, isBuyingSongShares);
    }

    // Calculate output amount using constant product formula
    function getAmountOut(uint256 inputAmount, uint256 inputReserve, uint256 outputReserve)
        public
        pure
        returns (uint256)
    {
        require(inputReserve > 0 && outputReserve > 0, "Invalid reserves");
        uint256 inputAmountWithFee = inputAmount * 997; // 0.3% fee
        uint256 numerator = inputAmountWithFee * outputReserve;
        uint256 denominator = inputReserve * 1000 + inputAmountWithFee;
        return numerator / denominator;
    }
}
