let students = [
  { name: "John", age: 20 },
  { name: "Jane", age: 22 },
  { name: "Jim", age: 21 },
  { name: "Jill", age: 23 }
];
let gpa = students.map((el) => {
  return el.marks / 10;
});
