let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let newArr = [...arr, 11, 12, 13, 14, 15];

let str = "Hello World";

let odd = [1, 3, 5, 7, 9];

let even = [2, 4, 6, 8, 10];

let numbers = [...odd, ...even]; // order matter here

let _numbers = [...even, ...odd]; // order matter here
