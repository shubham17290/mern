let btns = document.querySelectorAll("button");

for (btn of btns) {
  btn.oneclick = sayhello;
  btn.onmouseenter = function () {
    console.log("You clicked me!");
  };
  console.dir(btn);
}
function sayhello() {
  console.log("You clicked me!");
}
btn.onclick = sayhello;
