// Generate a self-signed certificate for local HTTPS development.
// Output: .certs/dev-key.pem + .certs/dev-cert.pem (gitignored).
// Requires `openssl` on PATH. A self-contained config is written next to the
// certificate so the build does not depend on the machine-wide openssl.cnf.
import { mkdirSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(root, '.certs');
const keyPath = resolve(dir, 'dev-key.pem');
const certPath = resolve(dir, 'dev-cert.pem');
const cnfPath = resolve(dir, 'openssl.cnf');

mkdirSync(dir, { recursive: true });

const which = spawnSync('openssl', ['version'], { encoding: 'utf8' });
if (which.status !== 0) {
  console.error('openssl was not found on PATH. Install OpenSSL 3.x, then re-run `npm run cert`.');
  console.error('The dev server falls back to plain HTTP while .certs/ is missing.');
  process.exit(1);
}

const config = `[ req ]
default_bits = 2048
distinguished_name = dn
prompt = no
x509_extensions = v3_req

[ dn ]
C = CN
ST = Local
L = Local
O = MyBlog Dev
CN = localhost

[ v3_req ]
subjectAltName = DNS:localhost,DNS:*.localhost,IP:127.0.0.1,IP:::1
basicConstraints = critical,CA:FALSE
keyUsage = critical,digitalSignature,keyEncipherment
extendedKeyUsage = serverAuth
`;
writeFileSync(cnfPath, config, 'utf8');

const res = spawnSync(
  'openssl',
  [
    'req', '-x509',
    '-newkey', 'rsa:2048',
    '-sha256',
    '-days', '825',
    '-nodes',
    '-keyout', keyPath,
    '-out', certPath,
    '-config', cnfPath,
  ],
  { encoding: 'utf8', env: { ...process.env, OPENSSL_CONF: cnfPath } },
);

if (res.status !== 0) {
  console.error(res.stderr || res.stdout || 'openssl failed');
  process.exit(1);
}

console.log(`Certificate written:\n  ${certPath}\n  ${keyPath}`);
console.log('Restart `npm run dev` to serve over https://localhost:4321');
