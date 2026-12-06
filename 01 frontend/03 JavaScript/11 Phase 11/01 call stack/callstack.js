function hello() {
  console.log(" inside hello function !");
  console.log("hello");
}
hello();
function demo() {
  console.log(" calling hello function !");
  hello();
}
console.log(" calling demo function !");
demo();
