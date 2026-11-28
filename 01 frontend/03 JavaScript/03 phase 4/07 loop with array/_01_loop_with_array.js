let fruits = ["Mango", "Apple", "Banana", "Litchi", "Orange"];
console.log("Array in forward : \n");
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]); // this will return in the form of the key value pair
}
console.log("\nArray in backwords : \n");
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(i, fruits[i]);
}
