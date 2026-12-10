import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const wallet = readFileSync(new URL('../wallet.html', import.meta.url), 'utf8');
const lab = readFileSync(new URL('../smart-account-lab.html', import.meta.url), 'utf8');
const research = readFileSync(new URL('../research.html', import.meta.url), 'utf8');
const hybrid = readFileSync(new URL('../hybrid-signature-lab.html', import.meta.url), 'utf8');
import { ml_dsa44 } from '@noble/post-quantum/ml-dsa.js';

test('wallet contains the verified QMS Testnet configuration', () => {
  assert.match(wallet, /0x4c18/);
  assert.match(wallet, /https:\/\/rpc\.testnet\.qms\.finance/);
  assert.match(wallet, /https:\/\/testnet\.qmsscan\.io/);
});

test('native transfer uses the selected connected provider', () => {
  assert.match(wallet, /if\(!wallet\)throw Error\("Connect Rabby or MetaMask first\."/);
  assert.match(wallet, /wallet\.request\(\{method:"eth_sendTransaction"/);
  assert.match(wallet, /chain!=="0x4c18"/);
  assert.doesNotMatch(wallet, /window\.ethereum\.request\(\{method:"eth_sendTransaction"/);
});

test('wallet has explicit local disconnect and input validation', () => {
  assert.match(wallet, /id="disconnect"/);
  assert.match(wallet, /removeListener\?\.\("accountsChanged",onAccounts\)/);
  assert.match(wallet, /0x\[a-fA-F0-9\]\{40\}/);
  assert.match(wallet, /Number\(amount\)<=0/);
});

test('smart account lab is QMS-chain-gated and clearly draft-only', () => {
  assert.match(lab, /activeChain!==QMS_HEX/);
  assert.match(lab, /submissionEnabled:false/);
  assert.match(lab, /No verified QMS EntryPoint, bundler/);
  assert.match(lab, /eip6963:announceProvider/);
});

test('research page distinguishes design proposal from implemented cryptography', () => {
  assert.match(research, /does not have an ML-DSA-enabled smart account/);
  assert.match(research, /browser-only ML-DSA-44 key-generation, signing, and verification demo/);
  assert.match(research, /not integrated into wallet transfers or on-chain account validation/);
  assert.match(research, /FIPS 204/);
});

test('ML-DSA-44 keygen, signing, verification, and tamper rejection work', () => {
  const keys = ml_dsa44.keygen();
  const message = new TextEncoder().encode('QVault QMS Testnet 19480 test vector');
  const context = new TextEncoder().encode('QVault CI FIPS 204 test');
  const signature = ml_dsa44.sign(message, keys.secretKey, { context });
  assert.equal(keys.publicKey.length, 1312);
  assert.equal(keys.secretKey.length, 2560);
  assert.equal(signature.length, 2420);
  assert.equal(ml_dsa44.verify(signature, message, keys.publicKey, { context }), true);
  assert.equal(ml_dsa44.verify(signature, new TextEncoder().encode('tampered'), keys.publicKey, { context }), false);
  assert.equal(ml_dsa44.verify(signature, message, keys.publicKey, { context: new TextEncoder().encode('wrong context') }), false);
  keys.secretKey.fill(0);
});

test('hybrid signature demo is explicit about off-chain scope and local verification', () => {
  assert.match(hybrid, /ml_dsa44\.sign/);
  assert.match(hybrid, /ml_dsa44\.verify/);
  assert.match(hybrid, /personal_sign/);
  assert.match(hybrid, /does not secure QVault wallet transfers/);
  assert.match(hybrid, /secret key is never exported or stored/i);
});
