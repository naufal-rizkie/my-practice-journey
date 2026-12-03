'use strict';

const readline = require('readline-sync');

const inputSize = Number(readline.question('Enter size: '));

// Print a ascending triangle pattern using asterisks.
let str = '';

for (let i = 0; i < inputSize; i++) {
  str += '*';
  
  console.log(str);
}