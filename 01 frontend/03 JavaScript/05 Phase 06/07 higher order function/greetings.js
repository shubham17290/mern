function multiplegreet(func, count) {
  // this is the higher order function
  for (let i = 1; i <= count; i++) {
    func();
  }
}
let greet = function () {
  console.log("hello");
};
multiplegreet(greet, 1000);
