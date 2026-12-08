'use strict';

const readline = require('readline-sync');

const inputYear = Number(readline.question('Enter a year: '));

/**
 * Function to determine Chinese Zodiac Sign based on the given year
 * @param {number} year 
 * @returns {string} Chinese Zodiac name
 */
function determineChineseZodiac(year) {
  const CHINESE_YEAR_CYCLE = 12;
  const cycleChineseYear = year % CHINESE_YEAR_CYCLE;

  switch(cycleChineseYear) {
    case 0:
      return 'monkey';
    case 1:
      return 'rooster';
    case 2:	
      return 'dog';
    case 3:
      return 'pig';
    case 4:	
      return 'Rat';
    case 5:	
      return 'ox';
    case 6:
      return 'tiger';
    case 7:	
      return 'rabbit';
    case 8: 
      return 'dragon';
    case 9:	
      return 'snake';
    case 10:	
      return 'horse';
    case 11:
      return 'sheep';
    default:
      return 'unknown';
  }
}

const chineseZodiacName = determineChineseZodiac(inputYear);

console.log(`\nThe Chinese zodiac for year ${inputYear} is ${chineseZodiacName}`);