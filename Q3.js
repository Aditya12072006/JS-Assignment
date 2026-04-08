/*
Assignment 4 - Q3: Mirror Corridor
Student: Aditya Kumar Yadav
*/

function isPalindrome(value) {
  if (value < 0) {
    return false;
  }

  var text = value.toString();
  var reversed = text.split("").reverse().join("");
  return text === reversed;
}

var n = parseInt(prompt("Enter N:"), 10);
var k = parseInt(prompt("Enter K:"), 10);
var answer = -1;

if (k !== 0) {
  for (var x = 0; x <= 100000; x++) {
    var candidate = n + x;

    if (candidate % k === 0 && isPalindrome(candidate)) {
      answer = x;
      break;
    }
  }
}

alert(String(answer));
