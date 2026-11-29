// Function to roll a dice
function rollDice() {
  // Math.random() gives a decimal between 0 and 1 (e.g., 0.45)
  // Multiplying by 6 gives a number between 0 and 5.99...
  // Math.floor() rounds it down to an integer (0 to 5)
  // Adding 1 shifts the range to (1 to 6)
  let diceValue = Math.floor(Math.random() * 6) + 1;

  console.log("You rolled a " + diceValue + "!");
}

// Call the function to test it
rollDice();
rollDice();
rollDice();
