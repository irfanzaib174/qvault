# QVault Build Status and Technical Plan

Last reviewed: 10 December 2026

## Latest implementation and verification
- Wallet native-send flow uses the same selected injected provider as wallet connection.
- Wallet disconnect clears the page's connected-account display and removes provider event listeners. It does not revoke the extension's site permission.
- Smart Account Lab supports EIP-6963 wallet discovery, local disconnect, account/network change events, and blocks draft creation unless Chain ID 19480 is active.
- Hybrid Signature Lab provides a browser-only FIPS 204 ML-DSA-44 proof of concept: temporary key generation, QMS-scoped challenge, ML-DSA signing and local verification, EVM personal_sign request, and tamper rejection.
- Manual Rabby acceptance completed on QMS Testnet: wallet connected on Chain ID 19480; ML-DSA keypair generated; ML-DSA signature verified locally; EVM personal_sign approved; tamper test passed (original accepted, modified rejected). No transaction was sent.
- Verification boundary: the demo records the 65-byte EVM wallet response but does not recover or independently verify the EVM signer. The ML-DSA proof is local/off-chain and is not used to authorize transfers.
- CI includes real ML-DSA-44 keygen/sign/verify/tamper tests and static wallet/research smoke tests. The previously checked workflow passed 7/7 tests and Pages deployment completed successfully.
- QMS EVM Compatibility documentation says accounts use standard Ethereum signatures and cannot currently be upgraded to post-quantum signatures on QMS Testnet. Do not describe the demo as quantum-resistant account security.

## Project goal
QVault is an early-stage QMS ecosystem wallet and smart-account research prototype. It is not a production wallet and must not be described as quantum-resistant today.

## Current browser capabilities
- Connects to injected EVM wallets (Rabby, MetaMask, or compatible).
- Reads public account address, active chain ID, and native balance.
- Offers to add/switch to QMS Testnet (chain ID 19480).
- Checks public QMS RPC using eth_chainId.
- Displays BTC, ETH, and SOL prices when CoinGecko is reachable.
- Provides QMS-Testnet-only native QMS transfers with recipient, amount, and chain validation and explicit wallet approval.
- Links submitted transactions to QMSScan.
- Provides browser-only ML-DSA-44 research demonstration with local verification and tamper rejection.

Native sending is an ordinary EVM transaction, not an ERC-4337 UserOperation and not post-quantum signed. Use a separate test wallet and valueless testnet tokens only.

## QMS facts verified against official documentation
- Chain ID: 19480 (0x4c18).
- RPC: https://rpc.testnet.qms.finance
- Explorer: https://testnet.qmsscan.io
- Native currency: QMS.
- Developer docs list Multicall3, CREATE2 deployer, and Permit2 as predeployed contracts.
- Testnet 2 uses hybrid ML-DSA-44 and Ed25519 for network finality, while user transactions continue to use standard Ethereum signatures.

Official references:
- https://docs.qms.finance/for-developers/network-and-rpc/
- https://docs.qms.finance/for-developers/tools-and-wallets/
- https://qms.finance/news/welcome-to-qms-testnet-2
- https://docs.qms.finance/for-developers/evm-compatibility/

## ERC-4337 status: pending infrastructure verification
The QMS developer tools page reviewed for this build does not publish a QMS EntryPoint address, bundler RPC, paymaster service, or supported account-abstraction deployment. This is not proof none exists; QVault must not guess values or claim live ERC-4337 support.

Before UserOperation submission, verify:
1. Supported EntryPoint version and canonical QMS Testnet address.
2. Working bundler endpoint and supported RPC methods.
3. Paymaster availability and policy.
4. Compatible account implementation and dependency versions.
5. End-to-end deployment, estimation, signing, submission, receipt, failure, and nonce tests.

Smart Account Lab remains a local educational draft builder and intentionally does not submit operations.

## Post-quantum security status
QMS's post-quantum finality protects network finality, not ordinary EVM wallet transaction signatures. QVault's ML-DSA demo verifies a local browser-generated signature against a QMS-scoped challenge and demonstrates tamper rejection. It does not provide an ML-DSA-enabled smart account, on-chain verification, secure persistent PQ key storage, or hybrid authorization for wallet transfers. The EVM personal_sign response is not independently verified.

Research milestones:
1. Define threat model and protection boundaries.
2. Compare standardized PQ signature options and wallet/account constraints.
3. Design hybrid account validation with migration and recovery assumptions.
4. Prototype only against a verified account-abstraction stack.
5. Obtain independent cryptographic review before security claims.

## Manual acceptance checklist
- [x] Open deployed GitHub Pages site over HTTPS.
- [x] Connect Rabby test account.
- [x] Confirm displayed account and QMS Testnet chain (19480).
- [x] Generate temporary ML-DSA-44 keypair.
- [x] Verify ML-DSA signature against original challenge.
- [x] Approve EVM personal_sign request in Rabby.
- [x] Confirm tamper test accepts original and rejects modified message.
- [ ] Confirm QMS RPC indicator reports Online.
- [ ] Confirm native balance matches wallet.
- [ ] Test a tiny native QMS transfer to an address you control and inspect QMSScan receipt.
- [ ] Confirm wrong-chain sends are blocked.
- [ ] Confirm invalid addresses and zero/negative amounts are rejected.
- [ ] Confirm canceling wallet request does not show a submitted transaction.
- [ ] Test desktop and mobile widths.
- [ ] Recheck deployed pages after every release.

The hybrid research test did not send a transaction and does not count as acceptance of the native-send flow.

## Known limitations
- No independent security audit.
- No ERC-4337 deployment, EntryPoint integration, bundler, or paymaster.
- No ML-DSA-enabled smart account, on-chain ML-DSA verification, or PQ protection for wallet transfers.
- EVM personal_sign response in hybrid demo is not independently verified.
- Disconnect is page-local; extension permissions are managed in the wallet.
- Swap and Buy are previews/external handoffs; no integrated router.
- CoinGecko prices may be unavailable or rate-limited.
- Native QMS sending is testnet-only and requires explicit wallet approval.

## Safe development rules
- Never ask users to paste a seed phrase or private key into QVault.
- Never store signing secrets in browser storage.
- Keep transaction approvals inside the connected wallet.
- Never enable mainnet sends from this prototype.
- Never guess contract addresses, bundler URLs, or paymaster endpoints.
- Treat QMS Testnet tokens as valueless test assets.

## 90-day execution plan
### Days 1–30: reliability and evidence
Complete repeatable desktop/mobile wallet acceptance tests; validate wallet connection, chain switching, RPC health, balance reads, and native testnet transfers; publish screenshots, transaction hashes, and demo recording; report only actual tester feedback and usage.

### Days 31–60: smart-account discovery
Ask QMS engineers to confirm EntryPoint, bundler, account implementations, and paymaster options. If confirmed, implement on a disposable test wallet; otherwise prototype locally and keep QMS deployment blocked.

### Days 61–90: post-quantum research
Publish a threat model, compare standardized PQ approaches, prototype hybrid validation in isolation, document key rotation/recovery/signature size/gas/migration, and seek independent cryptographic review.

## Evidence to collect
Public commits/releases; testnet transaction hashes and contract addresses only after successful deployment; demo video/screenshots; reproducible tests; voluntary tester feedback and actual usage metrics.
