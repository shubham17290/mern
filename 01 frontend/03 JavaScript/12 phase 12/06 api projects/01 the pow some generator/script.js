// 1. Grab DOM Elements
const getDogBtn = document.getElementById("get-dog-btn");
const dogImage = document.getElementById("dog-image");
const breedSelect = document.getElementById("breed-select");
const loadingText = document.getElementById("loading");

// 2. Populate the Dropdown (The Challenge)
async function loadBreeds() {
  try {
    // Fetch the list of all breeds
    const response = await fetch("https://dog.ceo/api/breeds/list/all");
    const data = await response.json();

    // The API returns an object where keys are the breed names
    const breeds = data.message;

    // Loop through the object and create an <option> for each breed
    for (const breed in breeds) {
      const option = document.createElement("option");
      option.value = breed;
      // Capitalize the first letter for better display
      option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
      breedSelect.appendChild(option);
    }
  } catch (error) {
    console.error("Error loading breeds:", error);
  }
}

// 3. Fetch the Dog Image
async function fetchDog() {
  // Show loading text, hide old image
  loadingText.style.display = "block";
  dogImage.style.display = "none";

  // Check if a specific breed is selected
  const selectedBreed = breedSelect.value;
  let apiUrl = "https://dog.ceo/api/breeds/image/random"; // Default API

  // If they selected a specific breed, change the API URL
  if (selectedBreed !== "random") {
    apiUrl = `https://dog.ceo/api/breed/${selectedBreed}/images/random`;
  }

  try {
    // Fetch data from the API
    const response = await fetch(apiUrl);
    const data = await response.json();

    // Update the image source
    dogImage.src = data.message;

    // Hide loading text, show the image
    loadingText.style.display = "none";
    dogImage.style.display = "block";
  } catch (error) {
    loadingText.textContent = "Oops! Failed to fetch a dog. Please try again.";
    console.error("Error fetching dog:", error);
  }
}

// 4. Event Listeners
// When the button is clicked, fetch a new dog
getDogBtn.addEventListener("click", fetchDog);

// 5. Initialize the App
// Load the breeds into the dropdown on page load
loadBreeds();
// Fetch an initial random dog on page load
fetchDog();
