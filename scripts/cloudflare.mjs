import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import process from 'node:process';

const commands = {
  login: ['login', '--scopes', 'account:read', 'user:read', 'pages:write'],
  deploy: ['pages', 'deploy', 'dist', '--project-name=minhye-portfolio-v3', '--branch=main'],
};
const args = commands[process.argv[2]];
if (!args) throw new Error('Expected login or deploy');

const result = spawnSync(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  ['--yes', 'wrangler@4', ...args],
  {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, XDG_CONFIG_HOME: resolve('.cloudflare-auth') },
  },
);
if (result.error) throw result.error;
process.exit(result.status ?? 1);
