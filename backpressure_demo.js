
// backpressure_demo.js
const { Readable, Writable } = require('stream');

class FastSource extends Readable {
  constructor(total = 1000) {
    super();
    this.i = 0;
    this.total = total;
  }
  _read() {
    if (this.i >= this.total) {
      this.push(null);
      return;
    }
    const chunk = `item-${this.i}\n`;
    this.i += 1;
    const ok = this.push(chunk);
    if (!ok) {
      console.log('Source: push returned false (consumer saturated) - pausing pushes');
    }
  }
}

class SlowSink extends Writable {
  _write(chunk, encoding, callback) {
    setTimeout(() => {
      process.stdout.write(`Sink processed: ${chunk.toString()}`);
      callback();
    }, 100);
  }
}

(async () => {
  const source = new FastSource(20);
  const sink = new SlowSink();

  source.on('data', (chunk) => {
    const ok = sink.write(chunk);
    if (!ok) {
      console.log('Main: sink.write returned false -> pausing source');
      source.pause();
    }
  });

  sink.on('drain', () => {
    console.log('Main: sink drain event -> resuming source');
    source.resume();
  });

  source.on('end', () => {
    console.log('Source ended. Calling sink.end()');
    sink.end();
  });

  sink.on('finish', () => console.log('Sink finished processing all data.'));
})();
