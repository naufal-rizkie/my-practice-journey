'use strict';

const readline = require('readline-sync');

const inputNum = Number(readline.question('Enter a number (integer): '));

if (!Number.isInteger(inputNum)) {
  console.log('Plase input the integer, try again!');
} else {
  inputNum % 2 === 0 ? console.log(`${inputNum} is even`) : console.log(`${inputNum} is odd`);
} 