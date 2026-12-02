function getMin(nums) {
  let min = nums.reduce((min, el) => {
    if (el < min) {
      return el;
    }
    return min;
  });
  return min;
}

let nums = [10, 20, 30, 40, 50, 5];

console.log(getMin(nums)); // Output: 5
