// DAY 22: LOOPS AND ARRAYS


// 1. CREATE AN ARRAY OF FIVE HOBBIES

console.log("MY HOBBIES");

const hobbies = [
    "Reading",
    "Learning technology",
    "Playing keyboard",
    "Coding",
    "Trading"
];

console.log("First hobby:", hobbies[0]);

console.log("Number of hobbies:", hobbies.length);


// 2. ADD, REMOVE AND CHANGE ARRAY ITEMS

console.log("CHANGING ARRAY ITEMS");

// Add a new hobby
hobbies.push("Listening to music");

console.log("After adding:", hobbies);

// Remove the last hobby
hobbies.pop();

console.log("After removing:", hobbies);

// Change the second hobby
hobbies[1] = "Learning programming";

console.log("After changing:", hobbies);


// 3. FOR LOOP: PRINT NUMBERS 1 TO 10

console.log("NUMBERS FROM 1 TO 10");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 4. MULTIPLICATION TABLE

console.log("7 TIMES TABLE");

const chosenNumber = 7;

for (let i = 1; i <= 12; i++) {
    console.log(
        chosenNumber + " x " + i + " = " + (chosenNumber * i)
    );
}


// 5. FOR...OF LOOP: PRINT EVERY HOBBY

console.log("PRINTING ALL HOBBIES");

for (const hobby of hobbies) {
    console.log(hobby);
}


// 6. WHILE LOOP: COUNTDOWN

console.log("COUNTDOWN");

let countdown = 5;

while (countdown >= 1) {
    console.log(countdown);

    countdown--;
}

console.log("Go!");


// 7. ADD NUMBERS INSIDE AN ARRAY

console.log("ADDING NUMBERS");

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const number of numbers) {
    total = total + number;
}

console.log("Numbers:", numbers);

console.log("Total:", total);
