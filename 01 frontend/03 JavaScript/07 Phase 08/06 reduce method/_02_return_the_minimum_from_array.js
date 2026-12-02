let nums = [10, 20, 30, 40, 50, 5];
let ans = nums.reduce((min, el) => {
  if (el < min) {
    return el;
  }
  return min;
});
console.log(ans); // Output: 5
