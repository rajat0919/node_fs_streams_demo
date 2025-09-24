
// stream_pipe.js
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'large-input.bin');
const dest = path.join(__dirname, 'copied-pipe.bin');

const read = fs.createReadStream(src);
const write = fs.createWriteStream(dest);

read.pipe(write);

read.on('open', () => console.log('Read stream open'));
write.on('close', () => console.log('Write stream closed: copy finished'));
read.on('error', (err) => console.error('Read error', err));
write.on('error', (err) => console.error('Write error', err));
