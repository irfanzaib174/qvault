# QVault Build Status and Technical Plan

Last reviewed: 10 December 2026

## Latest implementation update

- Wallet native-send flow now uses the same selected injected provider as the wallet connection, rather than falling back to a different global provider.
- Wallet disconnect clears the page's connected-account display and removes its provider event listeners. It does not revoke the extension's site permission.
- Smart Account Lab now supports EIP-6963 wallet discovery, local disconnect, account/network change events, and blocks draft creation unless Chain ID 19480 is active.
- Added a browser-only ML-DSA-44 proof of concept using the pinned @noble/post-quantum 0.8.0 package: temporary key generation, a QMS-scoped challenge, ML-DSA signing and local verification, EVM personal_sign approval, and tamper rejection. This is not connected to wallet transfers or on-chain account validation.
- Added the Hybrid Signature Lab to the main page and research navigation. Secret keys are held in page memory only and are not exported or persisted.
- CI now installs the pinned ML-DSA library and runs real keygen/sign/verify/tamper tests in Node.js, in addition to static wallet and research smoke tests.
- QMS EVM Compatibility documentation explicitly says accounts use standard Ethereum signatures and there is no way to upgrade an account to post-quantum signatures on QMS Testnet today. Therefore the demo cannot be represented as quantum-resistant QMS account security.
- Added Node.js smoke tests and a GitHub Actions workflow. Browser-wallet acceptance checks still require manual testing with a dedicated test wallet.

## Project goal

QVault is an early-stage QMS ecosystem wallet and smart-account research prototype. It is not a production wallet and must not be described as quantum-resistant today.

## What currently works in the browser prototype

- Connects to an injected EVM wallet (Rabby, MetaMask, or compatible provider).
- Reads the public account address, active chain ID, and native-asset balance.
- Offers to add and switch to QMS Testnet (chain ID 19480).
- Checks the public QMS RPC by calling `eth_chainId` and displays whether it returns `0x4c18`.
- Displays BTC, ETH, and SOL market prices from CoinGecko when that external API is reachable.
- Provides a QMS-Testnet-only native QMS transfer flow. It validates the recipient, amount, and chain ID, then asks the connected wallet to review and sign the transaction. QVault never receives a private key or seed phrase.
- Links a submitted transaction to QMSScan.

The transfer flow is an ordinary EVM native-token transaction. It is not an ERC-4337 UserOperation and is not post-quantum signed. Use a separate test wallet and valueless testnet tokens only.

## QMS facts verified against official documentation

- QMS Testnet chain ID: 19480 (hex `0x4c18`).
- RPC: `https://rpc.testnet.qms.finance`.
- Explorer: `https://testnet.qmsscan.io`.
- Native currency: QMS.
- QMS developer documentation lists Multicall3, CREATE2 deployer, and Permit2 as predeployed contracts.
- QMS documentation explains standard EVM tools and wallet compatibility.
- QMS Testnet 2 uses hybrid ML-DSA-44 and Ed25519 for network finality, while user transactions continue to use standard Ethereum signatures.

Official references:
- https://docs.qms.finance/for-developers/network-and-rpc/
- https://docs.qms.finance/for-developers/tools-and-wallets/
- https://qms.finance/news/welcome-to-qms-testnet-2

## ERC-4337 status: integration blocked pending verification

The official QMS developer tools page reviewed for this build documents Multicall3, CREATE2 deployer, and Permit2, but does not publish a QMS EntryPoint address, bundler RPC, paymaster service, or supported account-abstraction deployment. This is not proof that none exists; it means QVault must not guess an address or claim live ERC-4337 support.

Before enabling UserOperation submission, obtain and verify:
1. The supported ERC-4337 EntryPoint version and canonical deployed address on QMS Testnet 2.
2. A working bundler endpoint and supported RPC methods (including supported EntryPoint version).
3. Whether a paymaster is available and its policy.
4. A compatible account implementation and audited dependency versions.
5. Reproducible end-to-end tests: account deployment, UserOperation estimation, signing, submission, receipt, failure handling, and replay/nonce behavior.

The Smart Account Lab therefore remains a local educational draft builder. It intentionally does not submit operations.

## Post-quantum security status

QMS's post-quantum finality mechanism protects the network's finality process. It does not change the signature algorithm used by an ordinary EVM wallet transaction. QVault now has a browser-only ML-DSA-44 demonstration and EVM personal-sign challenge. It does not have an ML-DSA-enabled smart account, on-chain signature verification, secure persistent PQ key storage, or a hybrid authorization policy controlling wallet transactions. Do not market the current prototype as quantum-resistant.

Research milestones:
1. Define a threat model and document what is and is not protected.
2. Compare standardized post-quantum signature options and wallet/account constraints.
3. Design a hybrid account-validation approach with explicit migration and recovery assumptions.
4. Prototype only against a verified account-abstraction stack.
5. Add independent cryptographic review and security testing before any security claim.

## Manual acceptance checklist

- [ ] Open the deployed GitHub Pages site over HTTPS.
- [ ] Connect a dedicated Rabby/MetaMask test account.
- [ ] Confirm the displayed address matches the wallet.
- [ ] Add/switch to QMS Testnet and confirm chain ID 19480.
- [ ] Confirm the QMS RPC indicator reports Online.
- [ ] Confirm the displayed native balance matches the wallet.
- [ ] Send a tiny test amount to an address you control; inspect the wallet confirmation and QMSScan receipt.
- [ ] Confirm wrong-chain sends are blocked.
- [ ] Confirm invalid addresses and zero/negative amounts are rejected.
- [ ] Confirm canceling the wallet request does not show a submitted transaction.
- [ ] Test on desktop and mobile widths.
- [ ] Verify the deployed page after GitHub Pages finishes publishing.

## Known limitations

- No ERC-4337 deployment, EntryPoint integration, bundler, or paymaster.
- No ML-DSA-enabled smart account, on-chain ML-DSA verification, or post-quantum signature protection for wallet transactions.
- QVault's disconnect button disconnects the page's local provider session only; wallet-extension site permissions must be managed in the extension.
- No post-quantum user-wallet signatures or quantum-resistant protection.
- Swap and Buy are visual previews only; no router or aggregator is integrated.
- Token prices depend on a third-party CoinGecko API and may be unavailable or rate-limited.
- Native QMS sending is testnet-only and requires explicit wallet approval.
- The app has not undergone an independent security audit.

## Safe development rules

- Never ask users to paste a seed phrase or private key into QVault.
- Never store signing secrets in browser storage.
- Keep all transfer approvals inside the connected wallet.
- Never enable mainnet sends from this prototype.
- Never hardcode guessed contract addresses, bundler URLs, or paymaster endpoints.
- Treat all QMS Testnet tokens as valueless test assets.

## 90-day execution plan for the Builder Program

### Days 1–30: ship a verifiable QMS wallet prototype
- Validate wallet connection, chain switching, RPC health, native balance reads, and QMS Testnet-only native transfers.
- Capture reproducible test evidence: wallet/network screenshots, transaction hashes, and a short demo recording.
- Recruit a small number of voluntary testers; report only actual usage and feedback, never estimated or fabricated users.
- Fix issues found in desktop and mobile testing.

### Days 31–60: smart-account integration discovery and prototype
- Ask QMS engineers to confirm the supported EntryPoint version/address, bundler RPC, account implementations, and paymaster options.
- If supported infrastructure is confirmed, implement an ERC-4337 account on a disposable test wallet and test the full UserOperation lifecycle.
- If it is not yet available on QMS Testnet, build and test the account flow against a local ERC-4337 development stack, while keeping QMS deployment explicitly blocked.
- Publish contract source, tests, deployment scripts, and known limitations.

### Days 61–90: post-quantum account research
- Publish a threat model and compare standardized post-quantum signature approaches for smart-account validation.
- Prototype a hybrid validation design in an isolated test environment; do not claim it is quantum-safe before independent cryptographic review.
- Document key rotation, recovery, compatibility, signature-size, gas-cost, and migration trade-offs.
- Share progress, test evidence, and next milestones with QMS builders.

### Evidence to collect
- Public source-code commits and tagged releases.
- QMS Testnet transaction hashes and contract addresses only after successful deployment.
- Demo video and screenshots.
- Reproducible test output and bug fixes.
- Voluntary tester feedback and real usage metrics, if any.
