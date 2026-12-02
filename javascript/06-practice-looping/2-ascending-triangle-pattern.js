'use strict';

const readline = require('readline-sync');

const inputSize = readline.question('Enter size: ');

let str = '';

for (let i = 0; i < inputSize; i++) {
  str += '*';
  
  console.log(str);
}