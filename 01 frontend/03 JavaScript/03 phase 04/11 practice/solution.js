//  q:01
function removeElement(arr, num) {
  return arr.filter((item) => item !== num);
}
// Example
let arr1 = [1, 2, 3, 4, 5, 6, 2, 3];
let numToRemove = 2;
console.log(removeElement(arr1, numToRemove)); // [1, 3, 4, 5, 6, 3]
//  q:02
function countDigits(num) {
  // Convert to string to easily get length. Math.abs handles negative numbers.
  return Math.abs(num).toString().length;
}
// Example
let number2 = 287152;
console.log(countDigits(number2)); // 6

// q:03
function sumOfDigits(num) {
  let strNum = Math.abs(num).toString();
  let sum = 0;
  for (let i = 0; i < strNum.length; i++) {
    sum += parseInt(strNum[i]);
  }
  return sum;
}
// Or using reduce
function sumOfDigitsReduce(num) {
  return Math.abs(num)
    .toString()
    .split("")
    .reduce((sum, digit) => sum + parseInt(digit), 0);
}
// Example
let number3 = 287152;
console.log(sumOfDigitsReduce(number3)); // 25

// q:04
function factorial(n) {
  if (n < 0) return "Undefined for negative numbers"; // Good practice
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
// Examples
console.log(factorial(7)); // 5040
console.log(factorial(5)); // 120
console.log(factorial(3)); // 6
console.log(factorial(0)); // 1

// q:05
function findLargest(arr) {
  // Since array has only positive numbers, we can initialize with 0.
  // But Math.max(...) is the easiest way.
  return Math.max(...arr);
}
// Example
let arr5 = [5, 12, 8, 130, 44];
console.log(findLargest(arr5)); // 130
