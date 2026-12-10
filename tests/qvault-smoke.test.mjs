import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const wallet = readFileSync(new URL('../wallet.html', import.meta.url), 'utf8');
const lab = readFileSync(new URL('../smart-account-lab.html', import.meta.url), 'utf8');
const research = readFileSync(new URL('../research.html', import.meta.url), 'utf8');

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
  assert.match(research, /does not currently generate ML-DSA keys/);
  assert.match(research, /design proposal, not a cryptographic implementation/);
  assert.match(research, /FIPS 204/);
});
