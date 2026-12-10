# QVault

**QMS Testnet wallet prototype and post-quantum smart-account research**

QVault is an early-stage educational prototype exploring safer wallet interactions on QMS Testnet and future post-quantum smart-account authorization. It clearly separates working features from research demonstrations and infrastructure that still needs verification.

## Live demos
- Main project: https://irfanzaib174.github.io/qvault/
- Wallet: https://irfanzaib174.github.io/qvault/wallet.html
- Smart Account Lab: https://irfanzaib174.github.io/qvault/smart-account-lab.html
- Hybrid Signature Lab: https://irfanzaib174.github.io/qvault/hybrid-signature-lab.html
- Research: https://irfanzaib174.github.io/qvault/research.html
- Source: https://github.com/irfanzaib174/qvault

## Latest verified demo result
A manual Rabby test on QMS Testnet (Chain ID 19480) completed:
- Temporary FIPS 204 ML-DSA-44 keypair generated in browser memory.
- ML-DSA signature verified locally against the original QMS-scoped challenge.
- Rabby approved an EVM personal_sign request for the same challenge.
- Tamper test passed: original message accepted; modified message rejected.
- No blockchain transaction was sent.

Important boundary: the demo records the 65-byte EVM wallet response but does not recover or independently verify the EVM signer. The ML-DSA proof is local/off-chain and does not authorize wallet transfers.

## Current capabilities
- QMS Testnet setup, chain switching, and RPC health check.
- Injected-wallet connection, public address and native balance display.
- QMS-Testnet-only native QMS transfer flow with explicit wallet approval.
- QMSScan account and transaction links.
- External QWAP handoff; swaps are not executed inside QVault.
- Wallet safety learning center and quiz.
- Smart Account Lab: EIP-6963 wallet discovery and a chain-gated local UserOperation-style draft builder. No operation submission or contract deployment.
- Hybrid Signature Lab: browser-only ML-DSA-44 key generation, signing, local verification, and tamper rejection.

## QMS Testnet configuration
| Setting | Value |
| --- | --- |
| Network | QMS Testnet |
| Chain ID | 19480 (0x4c18) |
| RPC | https://rpc.testnet.qms.finance |
| Currency | QMS |
| Explorer | https://testnet.qmsscan.io |
| Faucet | https://faucet.testnet.qms.finance |

Testnet tokens have no monetary value. Use a separate test wallet; never send real assets to a testnet.

## Security boundaries and limitations
QMS's network-level post-quantum finality is separate from user-account signatures. QMS Testnet user accounts currently use standard Ethereum signatures. QVault does not provide quantum-resistant wallet transfers.

The Smart Account Lab is an educational local draft builder, not a deployed ERC-4337 account. A supported QMS EntryPoint, bundler, paymaster, and account implementation must be independently confirmed before integration.

No on-chain ML-DSA verification, ML-DSA-enabled smart account, secure persistent PQ key storage, independent EVM signer recovery in the demo, or independent security audit is provided. Swap/Buy are previews or external handoffs, not an integrated router. Browser-only secret-key handling is experimental, not production key management.

## Automated tests
Run with Node.js:
```bash
npm install
npm test
```
GitHub Actions runs the tests, including ML-DSA-44 key generation, signing, verification, and tamper rejection.

## Project documents
- [QMS Builder Cohort II project brief](docs/COHORT_II_SUBMISSION.md)
- [Build status and technical plan](docs/BUILD_STATUS_AND_PLAN.md)
- [QMS Testnet 2 integration plan](docs/QMS_TESTNET2_INTEGRATION.md)

## Safe development rules
- Never enter a seed phrase or private key into QVault.
- Never store signing secrets in browser storage.
- Keep transaction approvals inside the connected wallet.
- Never enable mainnet sends from this prototype.
- Never guess contract addresses, bundler URLs, or paymaster endpoints.
- Treat all QMS Testnet tokens as valueless test assets.

Built by Irfan Zaib.
