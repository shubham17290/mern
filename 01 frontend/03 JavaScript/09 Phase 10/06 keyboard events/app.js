let inp = document.querySelector("input");

//  this is for the keydown and this work when ever one type any key form the key board
// inp.addEventListener("keydown", function (event) {
//   console.log("key was pressed");
// });

inp.addEventListener("keyup", function (event) {
  console.log("key = ", event.key);
  console.log("code = ", event.code);
  console.log("key was released");
});

//  just play some game buddy

let inp1 = document.querySelector("input");

inp1.addEventListener("keydown", function (event) {
  console.log("code = ", event.code); //ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRi
  if (event.code == "KeyU") {
    console.log("character moves up");
  } else if (event.code == "KeyD") {
    console.log("character moves down");
  } else if (event.code == "KeyL") {
    console.log("character moves left");
  } else if (event.code == "KeyR") {
    console.log("character moves right");
  }
});
