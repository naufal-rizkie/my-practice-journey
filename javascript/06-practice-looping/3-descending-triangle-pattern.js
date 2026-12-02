'use strict';

const readline = require('readline-sync');

const inputSize = Number(readline.question('Enter size: '));

// Print a descending triangle pattern using asterisks.
for (let i = 0; i < inputSize; i++) {
  let str = '';

  for (let j = 0; j < inputSize - i; j++) {
    str += '*';
  }
  
  console.log(str);
}