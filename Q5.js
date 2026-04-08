/*
Assignment 4 - Q5: Skipping Numbers
Student: Aditya Kumar Yadav
*/

var target = parseInt(prompt("Enter N:"), 10);
var seed = parseInt(prompt("Enter seed:"), 10);
var skipDivisor = seed + 2;
var m = 0;
var sum = 0;

if (target > 0) {
  while (sum < target) {
    m++;

    // If skipDivisor is 0, skipping by multiples is undefined, so no values are skipped.
    if (skipDivisor !== 0 && m % skipDivisor === 0) {
      continue;
    }

    sum += m;
  }
}

alert("m = " + m + ", sum = " + sum);
