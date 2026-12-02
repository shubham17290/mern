//  this is the default parameter in the javascript

function add(a, b = 5) {
  return a + b;
}

function sum(a, b = 5, c = 10) {
  return a + b + c;
}

console.log(add(2)); // Output: 7
console.log(sum(2)); // Output: 17
