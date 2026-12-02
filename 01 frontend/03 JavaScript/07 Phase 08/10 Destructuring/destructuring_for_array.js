let name = [
  "tony",
  "bruce",
  "steve",
  "natasha",
  "clint",
  "wanda",
  "sam",
  "bucky",
  "peter",
  "tchalla"
];
//...rest -> will become an array of remaining elements
let [first, second, third, ...rest] = name;
console.log(first);
console.log(second);
console.log(third);
console.log(rest);
