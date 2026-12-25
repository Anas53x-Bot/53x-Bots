// Usage: node sign-update.js private-key.pem [update.json]
const fs = require('fs');
const crypto = require('crypto');
const [keyFile, file = 'update.json'] = process.argv.slice(2);
if (!keyFile) { console.error('Usage: node sign-update.js private-key.pem [update.json]'); process.exit(1); }
const key = crypto.createPrivateKey(fs.readFileSync(keyFile));
if (key.asymmetricKeyType !== 'ed25519') { console.error(`Expected an Ed25519 key, got ${key.asymmetricKeyType}.`); process.exit(1); }
const update = JSON.parse(fs.readFileSync(file, 'utf8'));
update.signature = crypto.sign(null, Buffer.from(update.payload, 'utf8'), key).toString('base64');
fs.writeFileSync(file, JSON.stringify(update));
console.log('Signed', file);
