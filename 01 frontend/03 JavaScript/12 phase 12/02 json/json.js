// Imagine this string is what you received from an API or LocalStorage
const jsonDataString =
  '{"name": "Shubham", "age": 25, "skills": ["JS", "CSS", "HTML"]}';

console.log("Original Data Type:", typeof jsonDataString); // "string"

// Convert the string to a JS Object
const jsObject = JSON.parse(jsonDataString);

console.log("New Data Type:", typeof jsObject); // "object"

// Now you can access properties using dot notation!
console.log("Name:", jsObject.name); // Output: Shubham
console.log("First Skill:", jsObject.skills[0]); // Output: JS

// A standard JavaScript Object
const userObject = {
  name: "Shubham",
  age: 25,
  isLoggedIn: true
};

console.log("Original Data Type:", typeof userObject); // "object"

// Convert the object into a string
const jsonString = JSON.stringify(userObject);

console.log("New Data Type:", typeof jsonString); // "string"
console.log("Stringified Data:", jsonString);
// Output: '{"name":"Shubham","age":25,"isLoggedIn":true}'
