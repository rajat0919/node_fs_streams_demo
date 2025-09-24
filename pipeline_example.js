
// pipeline_example.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { pipeline } = require('stream/promises');

(async () => {
  const src = path.join(__dirname, 'large-input.bin');
  const gz = path.join(__dirname, 'large-input.bin.gz');

  const read = fs.createReadStream(src);
  const gzip = zlib.createGzip();
  const write = fs.createWriteStream(gz);

  try {
    await pipeline(read, gzip, write);
    console.log('Pipeline succeeded: compressed to', gz);
  } catch (err) {
    console.error('Pipeline failed:', err);
  }
})();
