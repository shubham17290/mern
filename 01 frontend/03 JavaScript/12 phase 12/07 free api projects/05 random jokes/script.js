// 1. DOM Elements
const fetchBtn = document.getElementById("fetch-btn");
const jokeContent = document.getElementById("joke-content");
const loader = document.getElementById("loader");

// 2. Fetch Joke Function
async function fetchJoke() {
  // Show loader, hide old content, disable button
  loader.classList.remove("hidden");
  jokeContent.classList.add("hidden");
  fetchBtn.disabled = true;
  fetchBtn.textContent = "Thinking...";

  try {
    // Fetching from JokeAPI with safe-mode enabled
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");
    const data = await response.json();

    // Check if the API returned an error
    if (data.error) {
      throw new Error("No jokes found!");
    }

    // --- THE HUMAN TOUCH: Handling the API's two formats ---
    // The API returns either a "single" joke or a "twopart" joke.

    if (data.type === "single") {
      // Format: Single
      jokeContent.innerHTML = `<p id="joke-text">${data.joke}</p>`;
    } else {
      // Format: Twopart
      // We use CSS classes to style the setup and delivery differently.
      // The CSS animation will make the punchline pop in!
      jokeContent.innerHTML = `
                <span class="setup">${data.setup}</span>
                <span class="delivery">... ${data.delivery}</span>
            `;
    }
  } catch (error) {
    // Error handling if the API fails
    jokeContent.innerHTML = `<p id="joke-text" style="color: #ff4757;">Oops! The comedian is taking a break. Try again.</p>`;
    console.error("API Error:", error);
  } finally {
    // Hide loader, show content, re-enable button
    loader.classList.add("hidden");
    jokeContent.classList.remove("hidden");
    fetchBtn.disabled = false;
    fetchBtn.textContent = "Tell me another! 😂";
  }
}

// 3. Event Listeners
fetchBtn.addEventListener("click", fetchJoke);

// 4. Initialize App
// Fetch a joke automatically when the page loads
fetchJoke();
