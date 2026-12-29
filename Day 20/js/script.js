// 1. My first JavaScript message
console.log("Hello, JavaScript!");
console.log("Welcome to my Day 20 project.");


// 2. My variables
const name = "Emmanuel";
let age = 25;
const country = "Nigeria";

console.log(name);
console.log(age);
console.log(country);


// 3. JavaScript data types
const myName = "Emmanuel";       // String
const myAge = 25;                // Number
const isLearning = true;         // Boolean

console.log(typeof myName);
console.log(typeof myAge);
console.log(typeof isLearning);


// 4. Using template literals
const introduction = `My name is ${name}, I am ${age} years old, and I live in ${country}.`;

console.log(introduction);


// 5. Changing a variable with let
age = age + 1;

console.log("Next year, I will be " + age + " years old.");


// 6. Arithmetic operators
const firstNumber = 20;
const secondNumber = 5;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % 3);


// 7. Calculating year of birth
const currentYear = 2026;
const birthYear = currentYear - 25;

console.log("My estimated birth year is:", birthYear);
