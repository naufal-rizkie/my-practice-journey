'use strict';

const readline = require('readline-sync');

const inputSize = Number(readline.question('Enter size: '));

console.log('');

// Print a square pattern using asterisks.
for (let i = 0; i < inputSize; i++) {
  let str = '';

  for (let j = 0; j < inputSize; j++) {
    str += '*';
  }

  console.log(str);
}