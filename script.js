
// Step 2: JavaScript Data Types

// String
let name = "Junaid";
let city = "Karachi";

// Number
let age = 22;
let price = 499.99;

// Boolean
let isStudent = true;

// Undefined
let result;

// Null
let emptyValue = null;


// Step 3: Check Data Types


console.log("Type of name:", typeof name);
console.log("Type of city:", typeof city);
console.log("Type of age:", typeof age);
console.log("Type of price:", typeof price);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of result:", typeof result);
console.log("Type of emptyValue:", typeof emptyValue);
// Note: typeof null returns "object" (this is a JavaScript bug)



// Step 4: Type Conversion


// String to Number
let stringNumber = "25";
let convertedNumber = Number(stringNumber);

// Number to String
let numberValue = 100;
let convertedString = String(numberValue);

// String to Boolean
let stringBoolean = "true";
let convertedBoolean = Boolean(stringBoolean);



// Step 5: Print Converted Values


console.log("Converted Number:", convertedNumber);
console.log("Type after conversion:", typeof convertedNumber);

console.log("Converted String:", convertedString);
console.log("Type after conversion:", typeof convertedString);

console.log("Converted Boolean:", convertedBoolean);
console.log("Type after conversion:", typeof convertedBoolean);


// Step 6: Practice Task (Important)


// Non-numeric string to number
let wrongNumber = "abc";
let convertedWrongNumber = Number(wrongNumber);

console.log("Converted 'abc' to number:", convertedWrongNumber);
console.log("Type:", typeof convertedWrongNumber);
// Observation: Result is NaN (Not a Number)


// Convert 0 and 1 into boolean
let zeroBoolean = Boolean(0);
let oneBoolean = Boolean(1);

console.log("Boolean of 0:", zeroBoolean);
console.log("Boolean of 1:", oneBoolean);
// Observation:
// 0 converts to false
// 1 converts to true
