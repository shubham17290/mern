let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let max = -1;
/* way 1 :
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
console.log(max); // Output: 10
*/

let ans = arr.reduce((max, el) => {
  if (el > max) {
    return el;
  }
  return max;
});
console.log(ans); // Output: 10
