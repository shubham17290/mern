let arr1 = [1, 2, 3];
let arr2 = arr1; // arr2 mein arr1 ka reference gaya

arr2.push(4);
console.log(arr1); // Output: [1, 2, 3, 4] (arr1 bhi change ho gaya!)
