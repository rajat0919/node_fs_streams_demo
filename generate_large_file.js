
// generate_large_file.js
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'large-input.bin');
const stream = fs.createWriteStream(file);

const CHUNK = Buffer.alloc(1024 * 1024, 'a'); // 1 MB chunk
let written = 0;
const TARGET_MB = 50;

(async () => {
  for (let i = 0; i < TARGET_MB; i++) {
    if (!stream.write(CHUNK)) {
      await new Promise((res) => stream.once('drain', res));
    }
    written++;
    process.stdout.write(`\rWrote ${written} MB`);
  }
  stream.end(() => console.log('\nDone generating file:', file));
})();
