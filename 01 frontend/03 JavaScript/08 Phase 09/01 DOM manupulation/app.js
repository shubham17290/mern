let para1 = document.createElement("p");
para1.innerText = "Hey I'm red!";
document.querySelector("body").append(para1);

para1.classList.add("red");

let h3 = document.createElement("h3");
h3.innerText = "I'm a blue h3!";
document.querySelector("body").append(h3);

h3.classList.add("blue");
let div = document.createElement("div");
div.classList.add("my-div"); // Add the CSS class

let h1 = document.createElement("h1");
h1.innerText = "I'm in a div";

let p = document.createElement("p");
p.innerText = "ME TOO!";

div.append(h1, p); // You can append multiple elements at once!
document.querySelector("body").append(div);
