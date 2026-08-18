const {execFileSync} = require('child_process');
const out = execFileSync(process.execPath, ['index.js'], {encoding: 'utf8'});
if (out.trim() !== 'ok') { console.error('got: ' + out); process.exit(1); }
console.log('test-passed');
