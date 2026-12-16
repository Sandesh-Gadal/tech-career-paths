# Blockchain / Web3 Developer

> Builds decentralised applications and smart contracts on blockchains.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) or [Full-Stack](03-fullstack.md) Beginner, cryptography basics |
| **Common job titles** | Smart Contract Developer, Blockchain Engineer, Web3 Developer, Smart Contract Auditor |
| **Related paths** | [Fintech](45-fintech-payments.md), [Security](14-security-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Blockchain basics** | Blocks, hashing, Merkle trees, nodes, consensus (proof of work, proof of stake), finality |
| **Keys and wallets** | Public/private keys, addresses, seed phrases, signing transactions |
| **Ethereum** | Accounts, transactions, gas, the EVM, testnets |
| **Solidity basics** | Types, functions, modifiers, events, mappings, `msg.sender`, `payable` |
| **Tokens** | ERC-20 and ERC-721 standards |

**Build:** Deploy your own ERC-20 token and NFT contract to a testnet.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Development framework** | Foundry or Hardhat: compiling, testing, deploying, scripts, forking mainnet |
| **Testing** | Unit tests, fuzz tests, invariant tests |
| **dApp frontends** | Wallet connection, reading and writing contracts (viem, wagmi, ethers.js) |
| **Security** | Reentrancy, access control, integer issues, front-running, tx.origin, using OpenZeppelin |
| **Gas optimisation** | Storage vs memory vs calldata, packing, events |
| **Upgradeability** | Proxy patterns (transparent, UUPS), storage collisions |
| **Indexing and storage** | The Graph, IPFS |
| **Other chains** | Solana (Rust/Anchor), Layer 2s (Arbitrum, Optimism, Base) |

**Build:** A full dApp (e.g. a marketplace or DAO voting) with fuzz-tested contracts and a frontend.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **DeFi** | AMMs, lending protocols, oracles, flash loans, liquidations |
| **Advanced security** | Oracle manipulation, flash-loan attacks, MEV, formal verification, writing audit reports |
| **EVM internals** | Opcodes, assembly (Yul), storage layout |
| **Scaling** | Rollups (optimistic, ZK), bridges and their risks |
| **Zero-knowledge proofs** | ZK concepts, Circom, ZK rollups |
| **Account abstraction** | ERC-4337, smart wallets |
| **Protocol design** | Tokenomics, governance, incentives |

**Build:** An audited DeFi protocol, or competitive audit findings (Code4rena, Sherlock).

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Standard contracts, tests, frontend wiring |
| **Growing in value** | Security auditing, protocol design, economic reasoning |
| **How to stay ahead** | Use AI-assisted auditing tools, but never ship unaudited AI-written contracts |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Languages | Solidity, Vyper, Rust, Move |
| Frameworks | Foundry, Hardhat, Anchor |
| Libraries | OpenZeppelin, viem, wagmi, ethers.js |
| Security | Slither, Echidna, Certora |
| Infra | Alchemy, Infura, The Graph, IPFS |

## ✅ You've mastered it when
- [ ] You can write, test, audit and deploy a contract and explain its attack surface
