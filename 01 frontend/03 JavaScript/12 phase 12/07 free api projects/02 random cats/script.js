// 1. Grab DOM Elements
const catImage = document.getElementById("cat-image");
const loadingText = document.getElementById("loading");
const catTextInput = document.getElementById("cat-text");
const randomBtn = document.getElementById("random-btn");
const sayBtn = document.getElementById("say-btn");

// The base URL for the Cat as a Service API
const API_BASE_URL = "https://cataas.com/cat";

// 2. Helper Function: Show Loading State
function showLoading() {
  loadingText.classList.remove("hidden");
  catImage.classList.remove("loaded");
}

// 3. Helper Function: Hide Loading State
function hideLoading() {
  loadingText.classList.add("hidden");
  catImage.classList.add("loaded");
}

// 4. Fetch a completely random cat
function fetchRandomCat() {
  showLoading();

  // --- THE HUMAN TOUCH: Cache Busting ---
  // If we don't add a unique timestamp, the browser will just load the
  // exact same image from its cache every time.
  const timestamp = new Date().getTime();
  const url = `${API_BASE_URL}?t=${timestamp}`;

  // We just change the src. The browser handles the fetch.
  catImage.src = url;
  catImage.alt = "A completely random cat";
}

// 5. Fetch a cat that is "saying" the text from the input box
function fetchCatSayingText() {
  const text = catTextInput.value.trim();

  // If the user didn't type anything, just get a random cat
  if (!text) {
    fetchRandomCat();
    return;
  }

  showLoading();

  // --- THE HUMAN TOUCH: URL Encoding ---
  // If the user types "Hello World!", the space and "!" will break the URL.
  // encodeURIComponent() turns "Hello World!" into "Hello%20World%21"
  const encodedText = encodeURIComponent(text);
  const timestamp = new Date().getTime();

  const url = `${API_BASE_URL}/says/${encodedText}?t=${timestamp}`;

  catImage.src = url;
  catImage.alt = `A cat saying ${text}`;
}

// 6. Error Handling
// The CATAAS API is great, but occasionally it times out or fails to generate text.
function handleImageError() {
  // Stop the loading animation
  loadingText.classList.add("hidden");

  // Show a fallback message on the screen
  catImage.classList.add("loaded");
  catImage.src =
    "https://via.placeholder.com/600x400?text=The+cat+ran+away!+Try+again.";
  catImage.alt = "Cat not found";
}

// 7. Event Listeners
// When the image finishes loading successfully, hide the spinner
catImage.addEventListener("load", hideLoading);

// Button clicks
randomBtn.addEventListener("click", fetchRandomCat);
sayBtn.addEventListener("click", fetchCatSayingText);

// Allow pressing "Enter" in the text box to trigger the Say button
catTextInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    fetchCatSayingText();
  }
});

// 8. Initialize App
// Fetch a random cat as soon as the page loads
fetchRandomCat();
