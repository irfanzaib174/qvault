# QVault — QMS Testnet 2 Integration Plan

## Purpose

This document defines a staged, verifiable path for developing QVault on QMS. The current implementation is a browser-based educational prototype with read-only injected-wallet connectivity. It is not yet an ERC-4337 smart account and does not provide post-quantum wallet signatures.

## Verified QMS Testnet settings

| Setting | Value |
| --- | --- |
| Network | QMS Testnet |
| Chain ID | 19480 (0x4c18) |
| RPC | https://rpc.testnet.qms.finance |
| Currency | QMS |
| Explorer | https://testnet.qmsscan.io |
| Faucet | https://faucet.testnet.qms.finance |

These values match the QMS developer documentation. The public RPC is rate-limited and intended for development and testing.

## Implemented in this iteration

- Added an Add QMS Testnet wallet action using wallet_addEthereumChain.
- Added QMS Testnet recognition to the connected-wallet network display.
- Added QMSScan address links for connected accounts.
- Added QMSScan transaction-history configuration using the Blockscout v2 address API.
- Updated the project documentation to distinguish current functionality from future research.

The wallet action only requests network configuration. Wallet connection remains a separate user-approved action. QVault does not request a seed phrase or private key and does not submit transactions.

## Important protocol distinction

QMS Testnet 2 introduced a permissioned finalizer set using hybrid ML-DSA-44 and Ed25519 signatures for protocol finality. According to the QMS Testnet 2 announcement, ordinary user transactions continue to use standard Ethereum signatures.

Therefore, QVault must not claim that a wallet connected to QMS is automatically quantum-resistant. Network finality cryptography and user account-signature cryptography are different security layers.

## Next development milestones

### Milestone 1 — QMS connectivity validation
- Confirm eth_chainId returns 0x4c18.
- Test wallet network addition in Rabby and MetaMask.
- Verify balance reads and explorer address links.
- Test transaction-history API responses and graceful failure states.

### Milestone 2 — Account-abstraction feasibility
- Review the QMS EVM compatibility documentation.
- Verify whether a supported ERC-4337 EntryPoint and bundler/paymaster infrastructure are available.
- Document the exact EntryPoint version and addresses only after they are verified.
- Build a local or testnet-only account-abstraction proof of concept after dependencies are confirmed.

### Milestone 3 — Post-quantum research prototype
- Compare relevant standardized post-quantum signature approaches.
- Document key sizes, signature sizes, verification cost, UX impact, and migration considerations.
- Keep experiments separate from real wallet signing until reviewed and tested.
- Never describe an experimental implementation as audited or production-ready.

### Milestone 4 — Testing and security review
- Add automated checks for chain configuration and RPC errors.
- Add a threat model covering browser-wallet permissions, malicious pages, RPC trust, replay risks, and key custody.
- Seek independent review before any use with valuable assets.

## Safety requirements

- Use a dedicated test wallet and test tokens only.
- Never ask users to enter or share recovery phrases or private keys.
- Never sign or send a transaction without a clear explanation and explicit wallet approval.
- Treat RPC and explorer responses as untrusted external data.
- Do not promise quantum resistance, security audits, or production readiness without evidence.

## References

- QMS Network and RPC: https://docs.qms.finance/for-developers/network-and-rpc/
- QMS tools and wallets: https://docs.qms.finance/for-developers/tools-and-wallets/
- QMS Testnet 2 announcement: https://qms.finance/news/welcome-to-qms-testnet-2
