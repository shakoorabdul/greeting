// Step 1: Declare a simple function named greet

function greet(name = "Guest") {
    return "Hello, " + name + "!";
}

// Step 2: Invoke the function and log its result
console.log("--- Part 1: greet() ---");
console.log(greet("Alice")); 
console.log(greet());        

// Step 3: Create a function to add two numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log("\n--- Part 2: addNumbers() ---");
let sum = addNumbers(5, 7);
console.log("The sum of 5 and 7 is: " + sum);


// ============================================================================
// Part 3: Function Scope
// ============================================================================

// Step 4: Local and Global Scope
let x = 10; // Global variable

function changeValue() {
    let x = 50; // Local variable (shadows the global x)
    console.log("Inside changeValue() [Local Scope]: x =", x);
}

console.log("\n--- Part 3: Scope ---");
console.log("Before changeValue() [Global Scope]: x =", x); 
changeValue();
console.log("After changeValue() [Global Scope]: x =", x); // Global x is unchanged

// Step 5: Create a function with closure
function outerFunction() {
    let count = 0; // Local variable hidden from the outside world
    return function() {
        count++; // Updates the local variable from outerFunction
        return count;
    };
}

console.log("\n--- Part 4: Closures ---");
const counter = outerFunction(); // Capture the inner function
console.log("First call:", counter());  // 1
console.log("Second call:", counter()); // 2
console.log("Third call:", counter());  // 3

// This closure acts as a countdown timer starting from a given number
function createCountdown(startValue) {
    let currentCount = startValue;
    return function() {
        if (currentCount > 0) {
            currentCount--;
            return "T-minus " + currentCount;
        } else {
            return "Blast off!";
        }
    };
}

console.log("\n--- Bonus Challenge: Alternate Closure ---");
const timer = createCountdown(3);
console.log(timer()); // "T-minus 2"
console.log(timer()); // "T-minus 1"
console.log(timer()); // "T-minus 0"
console.log(timer()); // "Blast off!"