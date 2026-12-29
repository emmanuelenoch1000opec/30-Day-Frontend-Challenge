// DAY 21: OPERATORS AND CONDITIONS


// 1. ARITHMETIC OPERATORS

console.log("ARITHMETIC OPERATORS");

const firstNumber = 20;
const secondNumber = 5;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);


// 2. ASSIGNMENT SHORTCUTS

console.log("ASSIGNMENT SHORTCUTS");

let total = 10;

total += 5;
console.log("After += 5:", total);

total++;
console.log("After ++:", total);


// 3. COMPARISON OPERATORS

console.log("COMPARISON OPERATORS");

const numberA = 15;
const numberB = 10;

console.log("Greater than:", numberA > numberB);
console.log("Less than:", numberA < numberB);
console.log("Greater than or equal:", numberA >= numberB);
console.log("Less than or equal:", numberA <= numberB);
console.log("Strictly equal:", numberA === numberB);
console.log("Not equal:", numberA !== numberB);



// VOTING ELIGIBILITY CHECKER

console.log("VOTING CHECKER");

const ageInput = prompt("Enter your age:");

if (ageInput === null || ageInput.trim() === "") {
    console.log("You did not enter your age.");
} else {
    const age = Number(ageInput);

    if (Number.isNaN(age) || age < 0) {
        console.log("Please enter a valid age.");
    } else if (age >= 18) {
        console.log("You are eligible to vote.");
    } else {
        console.log("You are not eligible to vote.");
    }
}



// 5. GRADE CALCULATOR

console.log("GRADE CALCULATOR");

const scoreInput = prompt("Enter your examination score:");

if (scoreInput === null || scoreInput.trim() === "") {
    console.log("You did not enter a score.");
} else {
    const score = Number(scoreInput);

    if (score >= 70 && score <= 100) {
        console.log("Grade A");
    } else if (score >= 60 && score < 70) {
        console.log("Grade B");
    } else if (score >= 50 && score < 60) {
        console.log("Grade C");
    } else if (score >= 45 && score < 50) {
        console.log("Grade D");
    } else if (score >= 0 && score < 45) {
        console.log("Grade F");
    } else {
        console.log("Invalid score. Enter a number from 0 to 100.");
    }
}


// 6. LOGICAL AND OPERATOR (&&)

console.log("LOGIN CHECK");

const correctUsername = "Emmanuel";
const correctPassword = "12345";

const enteredUsername = prompt("Enter your username:");
const enteredPassword = prompt("Enter your password:");

if (
    enteredUsername === correctUsername &&
    enteredPassword === correctPassword
) {
    console.log("Login successful!");
} else {
    console.log("Incorrect username or password.");
}


// 7. LOGICAL OR OPERATOR (||)

console.log("WEEKEND CHECK");

const today = "Saturday";

if (today === "Saturday" || today === "Sunday") {
    console.log("It is the weekend!");
} else {
    console.log("It is a weekday.");
}


// 8. LOGICAL NOT OPERATOR (!)

console.log("LOGICAL NOT");

const isRaining = false;

console.log("Is it not raining?", !isRaining);