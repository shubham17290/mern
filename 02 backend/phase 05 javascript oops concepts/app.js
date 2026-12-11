// const stu1 = {
//   name: "adam",
//   age: 25,
//   marks: 95,
//   getMarks: function () {
//     return this.marks;
//   }
// };

// const stu2 = {
//   name: "eve",
//   age: 25,
//   marks: 99,
//   getMarks: function () {
//     return this.marks;
//   }
// };

// const stu3 = {
//   name: "casey",
//   age: 23,
//   marks: 85,
//   getMarks: function () {
//     return this.marks;
//   }
// };

// let arr1 = [1, 2, 3, 4];

// let arr2 = [1, 2, 3, 4];

// arr1.sayhello = () => {
//   console.log("hello ! , i am arr ");
// };

// arr2.sayhello = () => {
//   console.log("hello ! , i am arr ");
// };

//  this one is the factory function
// function personMaker(name, age) {
//   const person = {
//     name: name,
//     age: age,
//     talk() {
//       console.log(` hi my name is ${this.name}`);
//     }
//   };
//   return person;
// // }

// let p1 = personMaker(" shubham :", 21);
// let p2 = personMaker("shreya :", 25);

//  now lets see the another way to create the function and that is : constructors -> it doesn't return anything

//Constructors - doesn't return anything & start with capital

function Person(name, age) {
  this.name = name;
  this.age = age;
  console.log(this);
}

Person.prototype.talk = function () {
  console.log(`Hi, my name is ${this.name}`);
};

let p1 = new Person("adam", 25);
let p2 = new Person("eve", 25);
