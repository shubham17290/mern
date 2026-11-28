//  write a program to guess the favourite movie

let fav = "avatav";
let guess = prompt("guess my favorite movie name: ");
while (guess != favorite && guess != quit) {
  console.log("wrong");
  guess = prompt("guess again my favorite movie name : ");
}
