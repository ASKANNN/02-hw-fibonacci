import { Fibonacci } from './fibonacci.js';

const fibonacci = new Fibonacci(8);
// console.log(fibonacci);


console.log('=== Array.from ===');
console.log(Array.from(fibonacci));

// console.log('=== Spread ===');
// console.log([...fibonacci]);

// console.log('=== for of ===');
// for (const num of fibonacci) {
//     console.log(num);
// }


