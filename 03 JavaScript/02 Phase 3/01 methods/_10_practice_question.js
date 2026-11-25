// ==========================================
// Question 1
// ==========================================
let msg = "help!";
let q1Result = msg.trim().toUpperCase();
console.log("Q1 Output:", q1Result);

// ==========================================
// Question 2
// ==========================================
let name = "ApnaCollege";

// 1. name.slice(4, 9)
console.log("Q2.1 Output:", name.slice(4, 9));

// 2. name.indexOf("na")
console.log("Q2.2 Output:", name.indexOf("na"));

// 3. name.replace("Apna", "Our")
console.log("Q2.3 Output:", name.replace("Apna", "Our"));

// ==========================================
// Question 3 (New)
// ==========================================
// Separate the "College" part in above string & replace 'l' with 't' in it.

// Step 1: Separate "College" using slice (starts at index 4)
// Step 2: Replace 'l' with 't' using replaceAll
let q3Result = name.slice(4).replaceAll("l", "t");

// Alternatively, using a regular expression with a global flag:
// let q3Result = name.slice(4).replace(/l/g, "t");

console.log("Q3 Output:", q3Result);
