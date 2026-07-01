# Fractionalized Music NFTs

A pair of Solidity smart contracts that let an artist mint songs as NFTs and
split ownership of any song into tradeable ERC-20 shares — the same "NFT vault"
pattern popularized by [fractional.art](https://fractional.art) and NFTX,
applied to music.

Built with [Hardhat](https://hardhat.org), [OpenZeppelin](https://openzeppelin.com/contracts/)
contracts, and a full test suite.

## How it works

There are two contracts:

| Contract | Standard | Responsibility |
| --- | --- | --- |
| [`Album`](contracts/Album.sol) | ERC-721 | Mints songs as NFTs and orchestrates fractionalization / redemption. |
| [`Fractional`](contracts/Fractional.sol) | ERC-20 | One instance per fractionalized song; its supply represents shares of that song. |

The lifecycle of a single song:

1. **Mint** — the album owner (the artist) calls `mintSong(to, songId)` to mint
   a song NFT. Minting is restricted to the owner via `Ownable`.
2. **Fractionalize** — the song's holder calls
   `fractionalizeSong(name, symbol, songId, totalShares)`. This deploys a
   dedicated `Fractional` ERC-20, transfers the song NFT into that contract for
   custody, and mints `totalShares` shares to the caller. The `Album` contract
   is the owner of each `Fractional` instance so it can burn shares on redeem.
3. **Trade** — shares are ordinary ERC-20 tokens and can be transferred or
   traded freely.
4. **Redeem** — once a single account has reacquired 100% of the shares, it
   calls `redeem(songId)`. All shares are burned and the underlying NFT is
   released from the `Fractional` contract back to the redeemer, clearing the
   way for the song to be fractionalized again.

```
             mintSong                fractionalizeSong                 redeem
   artist ─────────────▶ holder ─────────────────────▶ Fractional ─────────────▶ redeemer
                                   (NFT locked, shares         │  (100% of shares
                                    minted to holder)          │   burned, NFT returned)
                                                        ERC-20 shares trade freely
```

## Project layout

```
contracts/
  Album.sol        # ERC-721 album + fractionalize/redeem logic
  Fractional.sol   # ERC-20 share token minted per fractionalized song
scripts/
  deploy.js        # deploys Album via Hardhat
test/
  Album.test.js    # full lifecycle + revert-path coverage
hardhat.config.js
```

## Getting started

Requires Node.js 18+.

```bash
npm install        # install dependencies
npm run compile    # compile the contracts
npm test           # run the test suite
```

## Deploying to a local node

Start a local Hardhat chain in one terminal:

```bash
npx hardhat node
```

Deploy to it from another:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

The deployed address is printed to the console:

```
Album deployed to: 0xYourDeployedContractAddress
```

## Deploying to a testnet

Copy `.env.example` to `.env` and fill in a testnet `PRIVATE_KEY` and RPC URL(s),
then target a configured network — `sepolia` or `baseSepolia`:

```bash
npx hardhat run scripts/deploy.js --network baseSepolia
```

`.env` is gitignored; use a throwaway key funded only with testnet ETH.

## Interacting via the console

```bash
npx hardhat console --network localhost
```

```js
const album = await ethers.getContractAt("Album", "0xYourDeployedContractAddress");

// Mint song #1 to an address (must be called by the album owner)
await album.mintSong("0xRecipientAddress", 1);

// Check ownership
console.log(await album.ownerOf(1));
```

## Design notes

- **Where the NFT lives.** While fractionalized, the song NFT is custodied by
  its `Fractional` contract, not by `Album`. `redeem` therefore transfers the
  NFT *from the `Fractional` contract* back to the redeemer.
- **Access control.** `mintSong` is `onlyOwner`; `fractionalizeSong` is guarded
  by an `onlySongOwner` modifier; `Fractional.burn` is `onlyOwner`, and the
  owner is always the `Album` contract.
- **Reentrancy.** `fractionalizeSong` and `redeem` are `nonReentrant`, and
  `redeem` follows the checks-effects-interactions pattern (tracking is cleared
  before the burn and NFT transfer).

## Possible extensions

- A marketplace / buyout mechanism so a majority holder can force-buy remaining
  shares at a set price instead of needing 100% to redeem.
- Per-song metadata (`tokenURI`) for the song NFTs.
- Automated source verification on Basescan/Etherscan in the deploy flow.

## License

MIT
