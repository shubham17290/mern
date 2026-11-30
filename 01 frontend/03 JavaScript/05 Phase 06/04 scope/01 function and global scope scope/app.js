//  local scope :
function sum(a, b) {
  let sum = a + b;
}
sum(4, 5);

// global and local scope
let add = 54; // global variable
function dosum(a, b) {
  let add = a + b; //function scope
  console.log(add);
}
dosum(3, 5);
console.log(add);
