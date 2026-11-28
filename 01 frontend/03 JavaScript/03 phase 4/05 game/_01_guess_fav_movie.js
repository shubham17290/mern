// Write a program to guess the favourite movie

const fav = "avatar"; // was "avatav" (likely typo). Change if intentional.
let guess = prompt("Guess my favorite movie name: ");

// Guard against null (user pressing Cancel) and compare case-insensitively
while (
  guess !== null &&
  guess.toLowerCase() !== fav &&
  guess.toLowerCase() !== "quit"
) {
  guess = prompt("Guess again, my favorite movie name: ");
}

if (guess !== null && guess.toLowerCase() === fav) {
  console.log("Kya baat hai bhai, mann ki baat jaan lete ho aap toh!");
} else {
  console.log("Better luck next time! The movie was: " + fav);
}
