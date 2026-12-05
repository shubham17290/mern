/* ==========================================
   Q1: Event Listeners Practice
   ========================================== */

// 1. load event
window.addEventListener("load", () => {
  console.log("Page has finished loading! (load event)");
});

// 2. mouseout event
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseout", () => {
  console.log("Mouse left the box! (mouseout event)");
  hoverBox.style.backgroundColor = "#333"; // Reset color
});

// (Adding mouseover just so it resets nicely when you hover back in)
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "#5c8dff";
});

// 3. keypress event
const keypressInput = document.getElementById("keypressInput");
keypressInput.addEventListener("keypress", (event) => {
  console.log(`Key pressed: ${event.key} (keypress event)`);
});

// 4. scroll event
const scrollBox = document.getElementById("scrollBox");
scrollBox.addEventListener("scroll", () => {
  console.log(`Scrolled to position: ${scrollBox.scrollTop}px (scroll event)`);
});

/* ==========================================
   Q2: Create a button using JavaScript
   ========================================== */

// Create the element
const newBtn = document.createElement("button");
newBtn.innerText = "Click me to turn Green";
newBtn.id = "dynamic-btn";

// Add event listener to change color to green
newBtn.addEventListener("click", function () {
  this.style.backgroundColor = "green";
  this.style.color = "white";
  this.innerText = "I am Green!";
});

// Inject the button into the DOM
const btnContainer = document.getElementById("button-container");
btnContainer.appendChild(newBtn);

/* ==========================================
   Q3: Dynamic Input & Validation
   ========================================== */

const nameInput = document.getElementById("nameInput");
const displayHeading = document.getElementById("displayHeading");

// Use the 'input' event so it triggers instantly on typing/pasting
nameInput.addEventListener("input", function () {
  // Get the current value typed by the user
  let currentValue = this.value;

  // Regular Expression:
  // [^a-zA-Z\s] means "Match anything that is NOT (a-z, A-Z, or whitespace)"
  // The 'g' flag means "global" (replace all occurrences)
  let cleanedValue = currentValue.replace(/[^a-zA-Z\s]/g, "");

  // If the value changed (meaning they typed a number or symbol),
  // update the input field to force-remove the invalid characters.
  if (currentValue !== cleanedValue) {
    this.value = cleanedValue;
  }

  // Update the heading dynamically
  if (cleanedValue.trim() === "") {
    displayHeading.innerText = "Your name will appear here...";
  } else {
    displayHeading.innerText = cleanedValue;
  }
});
