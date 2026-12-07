// 1. Grab DOM Elements
const adviceText = document.getElementById("advice-text");
const newAdviceBtn = document.getElementById("new-advice-btn");
const copyBtn = document.getElementById("copy-btn");

let currentAdvice = ""; // Variable to store the text so we can copy it

// 2. Fetch Advice Function
async function fetchAdvice() {
  // UI updates while loading
  adviceText.textContent = "Thinking of some wisdom...";
  newAdviceBtn.disabled = true;

  try {
    // Fetch from the Advice Slip API
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();

    // Extract the advice string
    currentAdvice = data.slip.advice;

    // Update the DOM
    adviceText.textContent = currentAdvice;

    // Enable the copy button now that we have advice
    copyBtn.disabled = false;
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("copied");
  } catch (error) {
    adviceText.textContent =
      "Oops! The universe didn't give me any advice right now. Try again.";
    console.error("Error fetching advice:", error);
  } finally {
    // Re-enable the button regardless of success or failure
    newAdviceBtn.disabled = false;
  }
}

// 3. Copy to Clipboard Function (The Challenge)
async function copyToClipboard() {
  if (!currentAdvice) return; // Do nothing if there's no text

  try {
    // Modern Clipboard API
    await navigator.clipboard.writeText(currentAdvice);

    // Visual feedback for success
    copyBtn.textContent = "Copied! ✓";
    copyBtn.classList.add("copied");

    // Revert button back to normal after 2 seconds
    setTimeout(() => {
      copyBtn.textContent = "Copy";
      copyBtn.classList.remove("copied");
    }, 2000);
  } catch (err) {
    console.error("Failed to copy text: ", err);
    copyBtn.textContent = "Failed to copy";
  }
}

// 4. Event Listeners
newAdviceBtn.addEventListener("click", fetchAdvice);
copyBtn.addEventListener("click", copyToClipboard);

// 5. Initialize on Page Load
fetchAdvice();
