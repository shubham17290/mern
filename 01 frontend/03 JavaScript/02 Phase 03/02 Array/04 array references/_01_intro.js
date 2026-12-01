let arr = ["a", " b"];

let arrcopy = arr;
//  now the arrcopy its also start pointing to the same array they are pointing to the same array , and they have the same memory location here , so that's why
console.log(arrcopy);

arrcopy.push("c");

console.log(arr);
//  this will return true value because this is pointing to the same address value

console.log(arr == arrcopy);

arr.push("d");

console.log(arr);

console.log(arrcopy);
