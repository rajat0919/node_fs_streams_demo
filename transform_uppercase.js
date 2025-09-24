
// transform_uppercase.js
const fs = require('fs');
const path = require('path');
const { Transform, pipeline } = require('stream');
const { promisify } = require('util');
const pipelineAsync = promisify(pipeline);

const src = path.join(__dirname, 'demo-async.txt');
const dest = path.join(__dirname, 'demo-upper.txt');

class UppercaseTransform extends Transform {
  _transform(chunk, encoding, callback) {
    const upper = chunk.toString('utf8').toUpperCase();
    callback(null, upper);
  }
}

(async () => {
  const read = fs.createReadStream(src, { encoding: 'utf8' });
  const upper = new UppercaseTransform();
  const write = fs.createWriteStream(dest);

  try {
    await pipelineAsync(read, upper, write);
    console.log('Transform pipeline done ->', dest);
  } catch (err) {
    console.error('Transform failed:', err);
  }
})();
