// --- 1. DARK MODE TOGGLE LOGIC ---
const toggleSwitch = document.querySelector(
  '.theme-switch input[type="checkbox"]'
);
const body = document.body;

// Check for saved user preference in local storage
const currentTheme = localStorage.getItem("theme");
if (currentTheme) {
  if (currentTheme === "dark") {
    body.classList.add("dark-mode");
    toggleSwitch.checked = true;
  }
}

// Function to switch theme
function switchTheme(e) {
  if (e.target.checked) {
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark"); // Save preference
  } else {
    body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light"); // Save preference
  }
}
toggleSwitch.addEventListener("change", switchTheme, false);

// --- 2. JOKE API LOGIC ---
const fetchBtn = document.getElementById("fetch-btn");
const jokeDisplay = document.getElementById("joke-display");
const apiUrl = "https://v2.jokeapi.dev/joke/Programming?safe-mode";

async function fetchJoke() {
  // 1. UI Updates: Show loading state
  fetchBtn.disabled = true;
  fetchBtn.textContent = "Loading...";
  jokeDisplay.innerHTML = `<p class="placeholder-text">Fetching joke...</p>`;

  try {
    // 2. Fetch data from the API
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // 3. Handle API errors (e.g., if the API is down)
    if (data.error) {
      throw new Error(data.message || "Failed to fetch a joke.");
    }

    // 4. Logic to handle both formats
    jokeDisplay.innerHTML = ""; // Clear loading text

    if (data.type === "single") {
      // Format 1: Single string joke
      const singleJoke = document.createElement("p");
      singleJoke.classList.add("joke-single");
      singleJoke.textContent = data.joke;
      jokeDisplay.appendChild(singleJoke);
    } else if (data.type === "twopart") {
      // Format 2: Setup and Delivery
      const setup = document.createElement("p");
      setup.classList.add("joke-setup");
      setup.textContent = data.setup;

      const delivery = document.createElement("p");
      delivery.classList.add("joke-delivery");
      delivery.textContent = data.delivery;

      jokeDisplay.appendChild(setup);
      jokeDisplay.appendChild(delivery);
    }
  } catch (error) {
    // Handle any network or logic errors
    console.error("Error fetching joke:", error);
    jokeDisplay.innerHTML = `<p class="placeholder-text" style="color: #ff4444;">Error: ${error.message}. Please try again.</p>`;
  } finally {
    // 5. Reset button state
    fetchBtn.disabled = false;
    fetchBtn.textContent = "Get a Joke";
  }
}

// Event Listener for the button
fetchBtn.addEventListener("click", fetchJoke);
