let num = [1, 2, 3, 4, 5];

let newNum = num.map(function (value) {
  // return value * 2;
  return value * value; // square of the number
});

let newNum2 = num.map((value) => {}); // using arrow function
