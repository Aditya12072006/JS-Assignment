/*
Assignment 4 - Q1: Digit Gatekeeper
Student: Aditya Kumar Yadav
*/

function isPrime(number) {
  if (number <= 1) {
    return false;
  }

  for (var i = 2; i * i <= number; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

function hasNoZeroDigit(number) {
  var digits = Math.abs(number).toString();
  return digits.indexOf("0") === -1;
}

function sumOfDigits(number) {
  var digits = Math.abs(number).toString();
  var sum = 0;

  for (var i = 0; i < digits.length; i++) {
    sum += parseInt(digits[i], 10);
  }

  return sum;
}

var l = parseInt(prompt("Enter L:"), 10);
var r = parseInt(prompt("Enter R:"), 10);
var k = parseInt(prompt("Enter K:"), 10);

var start = Math.min(l, r);
var end = Math.max(l, r);
var divisor = Math.abs(k);
var count = 0;

if (divisor === 0) {
  alert("0");
} else {
  for (var number = start; number <= end; number++) {
    if (
      number % divisor === 0 &&
      hasNoZeroDigit(number) &&
      isPrime(sumOfDigits(number))
    ) {
      count++;
    }
  }

  alert(String(count));
}
