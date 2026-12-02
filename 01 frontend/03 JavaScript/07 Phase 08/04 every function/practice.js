// check if all the numbers in our array are multiple of 10 or not
let nums = [10, 20, 30, 40, 50];
let ans = nums.every((value) => {
  return value % 10 == 0;
});
console.log(ans); // Output: true
