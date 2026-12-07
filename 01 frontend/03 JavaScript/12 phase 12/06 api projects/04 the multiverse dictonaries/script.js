// 1. State Variables
let currentPage = 1;
let currentSearch = "";
let totalPages = 1;

// 2. DOM Elements
const grid = document.getElementById("character-grid");
const statusMessage = document.getElementById("status-message");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageInfo = document.getElementById("page-info");

// 3. Fetch Characters
async function fetchCharacters() {
  statusMessage.textContent = "Loading characters...";
  grid.innerHTML = ""; // Clear grid

  // Challenge: Construct API URL with Search and Pagination
  let url = `https://rickandmortyapi.com/api/character/?page=${currentPage}`;
  if (currentSearch) {
    url += `&name=${currentSearch}`;
  }

  try {
    const response = await fetch(url);

    // The API returns a 404 if no search results are found
    if (!response.ok) {
      throw new Error("No characters found");
    }

    const data = await response.json();

    // Update state based on API response
    totalPages = data.info.pages;

    // Clear loading message
    statusMessage.textContent = "";

    // Render cards
    renderCharacters(data.results);

    // Update Pagination UI
    updatePagination();
  } catch (error) {
    // Handle errors (mostly from searches with 0 results)
    statusMessage.textContent =
      error.message === "No characters found"
        ? "No characters found in this dimension. Try another search."
        : "Error fetching data from the Multiverse.";
    grid.innerHTML = "";
    totalPages = 0;
    updatePagination();
  }
}

// 4. Render Cards
function renderCharacters(characters) {
  characters.forEach((char) => {
    // Create Card Container
    const card = document.createElement("div");
    card.classList.add("card");

    // Create Image
    const img = document.createElement("img");
    img.src = char.image;
    img.alt = char.name;

    // Create Info Container
    const info = document.createElement("div");
    info.classList.add("card-info");

    // Create Name
    const name = document.createElement("h2");
    name.textContent = char.name;

    // Create Status
    const status = document.createElement("div");
    // Make status class lowercase for CSS targeting (e.g., 'Alive' -> 'alive')
    const statusClass = char.status.toLowerCase();
    status.classList.add("status", statusClass);
    status.textContent = `${char.status} - ${char.species}`;

    // Assemble Card
    info.appendChild(name);
    info.appendChild(status);
    card.appendChild(img);
    card.appendChild(info);

    // Add to Grid
    grid.appendChild(card);
  });
}

// 5. Update Pagination Buttons
function updatePagination() {
  pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;

  // Disable Prev if on page 1 or if no results
  prevBtn.disabled = currentPage === 1 || totalPages === 0;

  // Disable Next if on the last page or if no results
  nextBtn.disabled = currentPage >= totalPages || totalPages === 0;
}

// 6. Event Listeners
// Challenge: Handle Search
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // We use encodeURIComponent to handle spaces/special characters in names
  currentSearch = encodeURIComponent(searchInput.value.trim());
  currentPage = 1; // Reset to page 1 on new search
  fetchCharacters();
});

// Challenge: Handle Pagination
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    fetchCharacters();
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top for better UX
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    fetchCharacters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

// 7. Initialize App
fetchCharacters();
