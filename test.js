const { spawnSync } = require('node:child_process');

const result = spawnSync(process.execPath, ['index.js'], {
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe']
});

const output = result.stdout.trim();
const passed = result.status === 0 && output === 'ok' && result.stderr === '';

process.exit(passed ? 0 : 1);
