// JavaScript Assignments

// Saylani Assignments

// Q # 1

var cityName = prompt("Enter your city name");

if (cityName == "Karachi") {
    alert("Welcome to city of Lights");
};

console.log(cityName);

// Q # 2

var gender = prompt("Enter Your gender");

if (gender == "male") {
    message1 = "Good Morning Sir";
}

if (gender == "female") {
    message1 = "Good Morning Madam";
}

alert(message1);

// Q # 3

var signalColor = prompt("Enter Signal Color");

if (signalColor == "red") {
    message2 = "Must Stop";
}

if (signalColor == "yellow") {
    message2 = "Ready to Move";
}

if (signalColor == "green") {
    message2 = "Move Now";
}

alert(message2);


// Q # 4

var carFuel = prompt("Enter Remaining Fuel in the car");

if (carFuel < 0.25) {
    alert("Please refill fuel in your car");
}

// Q # 5

// a
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true"); // True
}

// b
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true"); // false
}

// c
var c = 12;
if (c++ === 13) {
    alert("Condition 1 is true"); // false
}

if (c === 13) {
    alert("Condition 2 is true"); // True
}

if (++c < 14) {
    alert("Condition 3 is true"); // false
}

if (c === 14) {
    alert("Condition 4 is true"); // True
}

// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = laborCost+materialCost;
if (totalCost == materialCost+laborCost) {
    alert("The cost equals");
}

// e
if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}


// Q # 6
var totalMarks = 300;
var obtainedMarks = 219;
var percentage = (obtainedMarks/totalMarks)*100;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}

if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}

if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}

if (percentage < 60) {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marksheet</h1>"+"<br>"+"<br>");
document.write("Total marks: "+totalMarks+"<br>");
document.write("Marks Obtained: "+obtainedMarks+"<br>");
document.write("Percentage: "+percentage+"<br>");
document.write("Grade: "+grade+"<br>");
document.write("Remarks: "+remarks+"<br>"+"<br>"+"<br>");

// Q # 7
var secretNum = 3;
var guess = prompt("Enter secret Number");

if (guess == 3) {
    document.write("Bingo! Correct Answer");
}
if (guess == 4){
    document.write("Close enough to the right answer");
}

// Q # 8
var number = prompt("Enter Number");

if (number % 3 == 0) {
    alert(number + " is divisible by 3");
}

else{
    alert(number + " is not divisible by 3");
}

// Q # 9
var number = prompt("Enter Number");
if (number % 2 == 0) {
    alert(number + " is even number");
}

if (number % 2 !== 0) {
    alert(number + " is an odd number");
}


// Q # 10
var temp = prompt("Enter Temperature");

if (temp >= 40) {
    tempMessage = "It is too hot";
}

if (temp >= 30) {
    tempMessage = "Weather is Normal";
}

if (temp >= 20) {
    tempMessage = "Weather is cool";
}

if (temp >= 10) {
    tempMessage = "OMG! Weather is so cool";
}

alert(tempMessage);

// Q # 11
// Take inputs from the user
let num1 = (prompt("Enter the first number:"));
let num2 = (prompt("Enter the second number:"));
let operation = prompt("Enter the operation (+, -, *, /, %):");

// Perform the calculation using if statements
if (operation === "+") {
    alert(`${num1} + ${num2} = ${num1 + num2}`);
} 

else if (operation === "-") {
    alert(`${num1} - ${num2} = ${num1 - num2}`);
}

else if (operation === "*") {
    alert(`${num1} * ${num2} = ${num1 * num2}`);
} 

else if (operation === "/") {
        alert(`${num1} / ${num2} = ${num1 / num2}`);
    } 

else if (operation === "%") {
        alert(`${num1} % ${num2} = ${num1 % num2}`);
    } 
    
 else {
    alert("Invalid operation. Please enter one of +, -, *, /, %.");
}
