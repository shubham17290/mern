// 1. DOM Elements
const quoteCard = document.getElementById("quote-card");
const quoteContent = document.getElementById("quote-content");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const loader = document.getElementById("loader");
const apiWarning = document.getElementById("api-warning");

// --- THE FAIL-SAFE: Backup Quotes ---
const backupQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "It is never too late to be what you might have been.",
    author: "George Eliot"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  }
];

// 2. Fetch Quote Function
async function fetchQuote() {
  // Show loader, hide content, disable button
  loader.classList.remove("hidden");
  quoteCard.classList.add("hidden");
  apiWarning.classList.add("hidden");
  newQuoteBtn.disabled = true;

  // We use an AbortController to prevent the app from hanging forever if Render is asleep
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000); // 4-second timeout

  try {
    const response = await fetch(
      "https://quote-garden.onrender.com/api/v3/quotes/random",
      {
        signal: controller.signal
      }
    );

    clearTimeout(timeoutId); // Clear the timeout if the fetch succeeds

    if (!response.ok) throw new Error("API failed");

    const data = await response.json();

    // QuoteGarden returns data in an array format
    const quote = data.data[0];

    renderQuote(quote.quoteText, quote.quoteAuthor);
  } catch (error) {
    // If it times out, fails, or the server is asleep:
    console.warn("API failed or timed out. Using fallback quote.", error);

    // Pick a random backup quote
    const randomBackup =
      backupQuotes[Math.floor(Math.random() * backupQuotes.length)];

    renderQuote(randomBackup.text, randomBackup.author);

    // Show the warning message to the user
    apiWarning.classList.remove("hidden");
  } finally {
    // This runs whether it succeeded or failed
    loader.classList.add("hidden");
    quoteCard.classList.remove("hidden");
    newQuoteBtn.disabled = false;
  }
}

// 3. Render Function
function renderQuote(text, author) {
  // Update the text
  quoteText.textContent = text;
  quoteAuthor.textContent = `— ${author || "Unknown"}`;

  // --- HUMAN TOUCH: Re-trigger the CSS animation ---
  // To make the fade-in animation play every time a new quote loads,
  // we have to remove the class, force a reflow, then add it back.
  quoteContent.style.animation = "none";
  quoteContent.offsetHeight; /* trigger reflow */
  quoteContent.style.animation = null;
}

// 4. Event Listeners
newQuoteBtn.addEventListener("click", fetchQuote);

// 5. Initialize App
// Fetch a quote when the page loads
fetchQuote();
