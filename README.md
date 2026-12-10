# QVault

**Exploring Post-Quantum Wallet Security for the QMS Ecosystem**

QVault is an early-stage educational and integration prototype exploring wallet safety, QMS Testnet connectivity, and future post-quantum smart-account research.

## Live Demo

https://irfanzaib174.github.io/qvault/

## Current capabilities

- **QMS Testnet network setup** — Add QMS Testnet (Chain ID 19480) to an injected wallet.
- **Read-only wallet connection** — Display the connected public address, network, and native balance.
- **QMS explorer links** — Open the connected address on QMSScan.
- **QMS transaction history** — Request public transaction records from the QMS Blockscout-compatible API.
- **Wallet safety checklist and learning center** — Educational material about common wallet risks.
- **Interactive knowledge quiz** — Test basic Web3 security knowledge.

## QMS Testnet configuration

| Setting | Value |
| --- | --- |
| Network | QMS Testnet |
| Chain ID | 19480 (0x4c18) |
| RPC | https://rpc.testnet.qms.finance |
| Currency | QMS |
| Explorer | https://testnet.qmsscan.io |
| Faucet | https://faucet.testnet.qms.finance |

The public RPC is rate-limited and intended for development and testing. Testnet tokens have no monetary value. Do not send real assets to the testnet.

## Technical scope and security limitations

QVault currently connects to an injected EVM wallet for read-only information. It does **not** deploy or operate an ERC-4337 smart account, replace Ethereum transaction signatures, implement ML-DSA, audit contracts, or provide quantum-resistant wallet protection. The QMS protocol's hybrid ML-DSA-44 and Ed25519 finality mechanism is a network-level feature; it does not mean ordinary user wallet signatures are post-quantum.

See the [QMS Testnet 2 integration plan](docs/QMS_TESTNET2_INTEGRATION.md) for the staged technical roadmap.

## Roadmap

1. Validate QMS Testnet connectivity and explorer reads.
2. Document account-abstraction and ERC-4337 compatibility requirements on QMS.
3. Build a local/test-only smart-account prototype after confirming supported infrastructure.
4. Research post-quantum signature schemes and clearly separate research experiments from production wallet security.
5. Add tests, threat modeling, and reproducible deployment instructions.

## Technology

- HTML, CSS, and JavaScript
- Injected EVM wallet provider (MetaMask, Rabby, and compatible wallets)
- QMS Testnet JSON-RPC
- QMSScan / Blockscout-compatible public API
- GitHub Pages

## Development status

**Early-stage prototype.** Features are experimental and intended for education and testnet development only. Never enter a seed phrase or private key into QVault. Use a separate test wallet and test tokens.

---

Built by Irfan Zaib.
