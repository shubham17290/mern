let arr = [
  " banana",
  " mango",
  "pineapple",
  "tingo",
  "apple",
  "lichi",
  "papaya"
];
//  push
console.log(arr.length);
console.log(arr.push("mew"));
console.log(arr[7]);
//  pop

console.log(arr.pop()); // -> this will pop out the lastly added data inside the array ->mew
console.log(arr.pop()); // second last -> papaya

//  unshift add the element at the starting of the array
console.log(arr.unshift("bingo")); // this will return the size of the array > 7
console.log(arr);
