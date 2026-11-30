const sum = (a, b) => {
  console.log(a + b);
};
sum(2, 3);

// arrow function for the cube of any number

const cube = (n) => {
  return n * n * n;
};

let c = cube(4);

console.log(c);

const pow = (a, b) => {
  return a ** b;
};
let power = pow(3, 4);
console.log(power);

//  it will still work when you call the function
const hello = () => {
  console.log("hello world");
};
