# QVault — QMS Builder Cohort II Project Brief

## Project summary
QVault is an early-stage QMS Testnet wallet prototype and post-quantum smart-account research project. It combines practical EVM wallet interaction, a transparent smart-account learning lab, and an experimental FIPS 204 ML-DSA-44 browser demonstration.

- Main demo: https://irfanzaib174.github.io/qvault/
- Wallet: https://irfanzaib174.github.io/qvault/wallet.html
- Smart Account Lab: https://irfanzaib174.github.io/qvault/smart-account-lab.html
- Hybrid Signature Lab: https://irfanzaib174.github.io/qvault/hybrid-signature-lab.html
- Source code: https://github.com/irfanzaib174/qvault

## Problem
Wallet users need safer, understandable interactions as blockchain security evolves. Post-quantum research can be misunderstood when network-level finality, wallet signatures, and smart-account authorization are treated as the same thing.

## Approach
1. Wallet layer: connect an injected EVM wallet, inspect QMS Testnet account/network information, and initiate native QMS test-token transfers with explicit wallet approval.
2. Account-abstraction learning layer: construct and validate a local UserOperation-style draft while identifying infrastructure fields that need confirmation.
3. Post-quantum research layer: generate a temporary ML-DSA-44 keypair in the browser, sign a QMS-scoped challenge, verify it locally, and demonstrate tamper rejection.

## Demonstrated result
A manual Rabby test on QMS Testnet (Chain ID 19480) completed:
- Wallet connected on the expected chain.
- Temporary ML-DSA-44 keypair generated in browser memory.
- ML-DSA signature verified locally against the original challenge.
- Rabby approved an EVM personal_sign request.
- Tamper test passed: original message accepted; modified message rejected.
- No blockchain transaction was sent.

The EVM response is recorded but not independently recovered/verified. The ML-DSA proof is off-chain and is not used to authorize transfers.

## Technical scope
- QMS Testnet Chain ID: 19480 (0x4c18)
- RPC: https://rpc.testnet.qms.finance
- Explorer: https://testnet.qmsscan.io
- HTML, CSS, JavaScript; injected EVM wallet provider.
- Browser ML-DSA-44 demo using pinned @noble/post-quantum 0.8.0.
- Node.js automated tests and GitHub Actions.

## Important limitations
QMS Testnet user accounts currently use standard Ethereum signatures. Network-level hybrid ML-DSA-44/Ed25519 finality does not make user wallet signatures post-quantum. QVault does not currently provide quantum-resistant wallet transfers.

The Smart Account Lab is a local educational draft builder, not a deployed ERC-4337 account. A QMS EntryPoint address/version, bundler endpoint, paymaster availability, and supported account implementation must be confirmed before real UserOperation integration.

The project is experimental and unaudited. It is not production-ready and must not be described as quantum-resistant.

## Cohort support requested
1. Confirm QMS-supported ERC-4337 infrastructure and recommended account architecture.
2. Review wallet interaction and testnet integration.
3. Provide cryptography/security mentorship for threat modeling, key lifecycle, and hybrid authorization research.
4. Advise on a responsible path from educational proof of concept to a tested prototype.

## Next milestones
- Reliability: complete repeatable desktop/mobile wallet acceptance tests and publish evidence.
- Account abstraction: confirm QMS infrastructure, then prototype only against verified contracts and services.
- PQ research: publish a threat model and explore hybrid account validation in an isolated environment, with independent review before security claims.

## Links
- Repository: https://github.com/irfanzaib174/qvault
- Live project: https://irfanzaib174.github.io/qvault/
- Hybrid signature demo: https://irfanzaib174.github.io/qvault/hybrid-signature-lab.html
- Build status: https://github.com/irfanzaib174/qvault/blob/main/docs/BUILD_STATUS_AND_PLAN.md
