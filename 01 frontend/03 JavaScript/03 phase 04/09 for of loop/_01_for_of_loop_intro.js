let fruits = ["mango", "apple", "banana", "lichi", "pineapple", "gwava", ""];
console.log("lets see the array : ");
for (fruit of fruits) {
  console.log(fruit);
}

console.log("lets see the string : ");
let str = "This_is_my_buddy_shubham";
let count = 0;
for (i of str) {
  // lets count the string character :
  console.log(count, " ", i);
  count++;
}

let heroes = [
  ["ironman", "spiderman", "thor"],
  ["superman", "wonder woman", "flash"]
];

for (list of heroes) {
  for (hero of list) {
    console.log(hero);
  }
}
