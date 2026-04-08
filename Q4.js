/*
Assignment 4 - Q4: Fare Calculator
Student: Aditya Kumar Yadav
*/

var base = parseInt(prompt("Enter base fare:"), 10);
var distance = parseInt(prompt("Enter distance:"), 10);
var minutesLate = parseInt(prompt("Enter minutesLate:"), 10);
var seed = parseInt(prompt("Enter seed:"), 10);

var fare = base + 7 * distance;

if (minutesLate > 15) {
  fare += 20;
}

if (distance > 10) {
  fare += Math.floor(fare * 0.1);
}

if (seed % 2 !== 0) {
  fare -= seed;
} else {
  fare += seed;
}

fare = Math.ceil(fare / 5) * 5;

alert(String(fare));
