'use strict';

const readline = require('readline-sync');

const inputMinimum = Number(readline.question('Enter minimum: '));
const inputMaximum = Number(readline.question('Enter maximum: '));

/**
 * Generates a random whole number between the minimum and maximum values, inclusive.
 * @param {number} min - The minimum value of the range.
 * @param {number} max - The maximum value of the range.
 * @returns {number} A random whole number within the specified range.
 */
function generateRandomNumber(min, max) {
  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;

  return randomNum;
}

const result = generateRandomNumber(inputMinimum, inputMaximum);

console.log(`Random number between ${inputMinimum} and ${inputMaximum}: ${result}`);