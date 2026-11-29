// create a function that return the concatenation of all strings in an array
let str = ["hi", "_hello", "_bye", "_!"];
function concat(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result += str[i];
  }
  return result;
}
concat(str);
