
// async_read_write.js
const fs = require('fs').promises;
const path = require('path');

(async () => {
  const file = path.join(__dirname, 'demo-async.txt');
  await fs.writeFile(file, 'Hello from async write\nLine2\n');
  const data = await fs.readFile(file, 'utf8');
  console.log('Async Read ->', data);
})();
