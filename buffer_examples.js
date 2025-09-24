
// buffer_examples.js
const buf1 = Buffer.from('Hello');
const buf2 = Buffer.from('World');

console.log('buf1 length', buf1.length);
console.log('buf1 as string', buf1.toString('utf8'));

const combined = Buffer.concat([buf1, Buffer.from(' '), buf2]);
console.log('Combined:', combined.toString());

const bufAlloc = Buffer.alloc(8);
console.log('Allocated buffer:', bufAlloc);
