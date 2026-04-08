/*
Assignment 4 - Q2: Roll-Seed Lock
Student: Aditya Kumar Yadav
*/

var n = parseInt(prompt("Enter N:"), 10);
var seed = parseInt(prompt("Enter seed:"), 10);
var current = n;

for (var step = 0; step < 3; step++) {
  if (current % 2 === 0) {
    current = current / 2 + seed;
  } else {
    current = current * 3 - seed;
  }
}

var isThreeDigit = current >= 100 && current <= 999;
var middleDigit = Math.floor(current / 10) % 10;
var isValid = isThreeDigit && middleDigit === seed;

alert((isValid ? "YES, " : "NO, ") + current);
