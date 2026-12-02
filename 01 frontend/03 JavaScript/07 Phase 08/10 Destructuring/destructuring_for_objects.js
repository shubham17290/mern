const student = {
  name: "karan",
  class: 9,
  age: 14,
  subjects: ["hindi", "english", "math", "science", "social studies"],
  username: "karan123",
  password: 1234
};
// this is called destructuring of object

const { username: user, password: pass } = student;

console.log(user); //"karan123"
