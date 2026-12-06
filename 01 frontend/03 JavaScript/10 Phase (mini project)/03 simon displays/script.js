let gameseq = []; // store the game sequence logic
let userseq = []; // store the user sequence data
let started = false;
let btns = ["red", "teal", "orange", "blue"];
let level = 0;
let h2 = document.querySelector("h2");

// --- 1. START THE GAME ---
document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game is started");
    started = true;
    levelUp();
  }
});

// --- 2. BUTTON FLASH ANIMATION ---
function btnflash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 300);
}

// --- 3. GAME TURN (Level Up) ---
function levelUp() {
  userseq = []; // Reset user sequence for the new level
  level++;
  h2.innerText = `Level ${level}`;

  let randidx = Math.floor(Math.random() * btns.length);
  let randcolor = btns[randidx];
  let randbtn = document.querySelector(`#${randcolor}`); // Using ID selector matching your HTML

  gameseq.push(randcolor);
  console.log("Game Sequence:", gameseq);

  btnflash(randbtn);
}

// --- 4. USER TURN (Event Listeners) ---
// Select all buttons from your HTML
let allBtns = document.querySelectorAll(".btn");

// Add a click listener to every button
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function btnPress() {
  if (!started) return; // Ignore clicks if the game hasn't started

  let btn = this;
  btnflash(btn); // Flash the button the user clicked

  let userColor = btn.getAttribute("id"); // Gets "red", "teal", etc.
  userseq.push(userColor);
  console.log("User Sequence:", userseq);

  // Check if the button clicked was correct
  checkAnswer(userseq.length - 1);
}

// --- 5. CHECK ANSWER & GAME OVER ---
function checkAnswer(currentLevel) {
  // Check if the latest click matches the game sequence
  if (userseq[currentLevel] === gameseq[currentLevel]) {
    console.log("Correct!");

    // If the user has completed the entire sequence
    if (userseq.length === gameseq.length) {
      setTimeout(function () {
        levelUp(); // Move to the next level
      }, 500);
    }
  } else {
    console.log("Wrong!");
    // Game Over Logic
    h2.innerText = "Game Over! Press any key to restart.";

    // Add a red background to the body to show game over (optional CSS)
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(() => {
      document.querySelector("body").style.backgroundColor = "white";
    }, 200);

    resetGame();
  }
}

// --- 6. RESET GAME ---
function resetGame() {
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
}
