/*
Assignment 4 - Q6: Contest Score Judge
Student: Aditya Kumar Yadav
*/

var a = parseInt(prompt("Enter a:"), 10);
var b = parseInt(prompt("Enter b:"), 10);
var c = parseInt(prompt("Enter c:"), 10);

var score = 3 * a + b - 2 * c;

if (score < 0) {
  score = 0;
}

if (a + b + c > 50) {
  score -= 10;
}

var result = score >= 60 ? "PASS" : "FAIL";

alert("Final Score: " + score + "\n" + result);
