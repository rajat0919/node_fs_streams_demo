
// sync_read_write.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'demo-sync.txt');

// write synchronously (blocks)
fs.writeFileSync(file, 'Hello from sync write\nLine2\n');

// read synchronously
const data = fs.readFileSync(file, 'utf8');
console.log('Sync Read ->', data);
