# QVault

**Exploring Post-Quantum Wallet Security for the QMS Ecosystem**

QVault is an early-stage educational and integration prototype exploring wallet safety, QMS Testnet connectivity, and future post-quantum smart-account research.

## Live demos

- Main project: https://irfanzaib174.github.io/qvault/
- Wallet prototype: https://irfanzaib174.github.io/qvault/wallet.html
- Smart Account Lab: https://irfanzaib174.github.io/qvault/smart-account-lab.html
- Post-Quantum Research: https://irfanzaib174.github.io/qvault/research.html
- Hybrid Signature Lab: https://irfanzaib174.github.io/qvault/hybrid-signature-lab.html

The Hybrid Signature Lab is an experimental, browser-only FIPS 204 ML-DSA-44 proof of concept. It does not protect on-chain wallet transfers or deploy a quantum-resistant account.

## Current capabilities

- **QMS Testnet network setup** — Add QMS Testnet (Chain ID 19480) to an injected wallet.
- **Wallet prototype** — Connect an injected wallet, read its public address and native balance, check QMS RPC availability, and send native QMS test tokens on QMS Testnet after explicit wallet approval.
- **QMS explorer links** — Open the connected account and submitted native-transfer transactions on QMSScan.
- **QWAP handoff** — Open the QMS Testnet DEX separately; QVault does not execute swaps internally.
- **Wallet safety learning center and quiz** — Educational security content.
- **Smart Account Lab** — Connect an injected test wallet, validate a target address and hex call data, and create a local educational UserOperation draft with missing infrastructure fields explicitly marked.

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

## Smart Account Lab status and limitations

The Smart Account Lab is an educational client-side draft builder, **not** a deployed ERC-4337 account. It does not sign or submit UserOperations, deploy contracts, or connect to a bundler or EntryPoint. QMS EntryPoint and bundler support, deployment addresses, and paymaster availability must be independently verified before live integration.

QVault does **not** implement ML-DSA, replace ordinary Ethereum wallet signatures, audit contracts, or provide quantum-resistant wallet protection. The QMS protocol's hybrid ML-DSA-44 and Ed25519 finality mechanism is a network-level feature; it does not mean ordinary user wallet signatures are post-quantum.

See the [QMS Testnet 2 integration plan](docs/QMS_TESTNET2_INTEGRATION.md) and the [verified build status and technical plan](docs/BUILD_STATUS_AND_PLAN.md).

## Next engineering milestones

1. Verify QMS RPC and explorer behavior with reproducible tests.
2. Confirm QMS support for ERC-4337: canonical EntryPoint version/address, bundler RPC, supported account implementations, and paymaster options.
3. Build and test a local-only smart-account contract prototype against a verified EntryPoint.
4. Research post-quantum signature schemes and document threat models, key lifecycle, and migration assumptions.
5. Add automated tests, security review, and deployment instructions before any live testnet submission.

## Technology

- HTML, CSS, and JavaScript
- Injected EVM wallet provider (Rabby, MetaMask, and compatible wallets)
- QMS Testnet JSON-RPC
- QMSScan / Blockscout-compatible public API
- GitHub Pages

## Development status

**Early-stage prototype.** QMS Testnet native transfers are supported through the connected wallet; ERC-4337 and post-quantum user-account security remain research milestones. Experimental and educational only. Never enter a seed phrase or private key into QVault. Use a separate test wallet and test tokens.

---

Built by Irfan Zaib.
