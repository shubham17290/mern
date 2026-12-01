let arr = [
  {
    name: "John",
    marks: 90
  },
  {
    name: "Jane",
    marks: 85
  },
  {
    name: "Bob",
    marks: 95
  }
];

arr.forEach((el) => {
  console.log(el.name + " has scored " + el.marks + " marks.");
});
