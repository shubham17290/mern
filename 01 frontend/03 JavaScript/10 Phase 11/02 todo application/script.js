let btn = document.querySelector("button");

let ul = document.querySelector("button");

let inp = document.querySelector("input");

btn.addEventListener("click", function () {
  console.log(" clicked !");
  console.log(inp.value);
  inp.value = "";
});
