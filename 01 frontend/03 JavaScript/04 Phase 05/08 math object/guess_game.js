// 1. Ask the user for the maximum number
let max = parseInt(prompt("Enter the maximum number:"));

// 2. Generate a random number between 1 and max
const targetNumber = Math.floor(Math.random() * max) + 1;

let guess = parseInt(prompt(`Guess a number between 1 and ${max}`));
let attempts = 0;

// 3. Keep looping until the user guesses correctly
while (guess !== targetNumber) {
  attempts++;

  // Handle if the user clicks "Cancel" or enters something that isn't a number
  if (isNaN(guess)) {
    alert("Please enter a valid number.");
    guess = parseInt(prompt(`Guess a number between 1 and ${max}`));
    continue;
  }

  // 4. Give hints
  if (guess < targetNumber) {
    guess = parseInt(prompt("Too low! Try again:"));
  } else if (guess > targetNumber) {
    guess = parseInt(prompt("Too high! Try again:"));
  }
}

// 5. The user guessed correctly
alert(
  `Congratulations! You guessed the number ${targetNumber} in ${attempts} tries.`
);
