let btns = document.querySelectorAll("button");

for (btn of btns) {
  btn.addEventListener("click", sayHello);
  btn.addEventListener("click", sayName);
  btn.addEventListener("dblclick", function () {
    console.log(" you double clicked me !");
  });
}

function sayHello() {
  console.log("You clicked me!");
}

function sayName() {
  console.log("Hi shubham how are you ?");
}
