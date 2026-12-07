// 1. DOM Elements
const grid = document.getElementById("character-grid");
const loadingText = document.getElementById("loading");
const searchInput = document.getElementById("search-input");
const houseFilter = document.getElementById("house-filter");
const modal = document.getElementById("character-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");
const pagination = document.getElementById("pagination");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const pageInfo = document.getElementById("page-info");

// 2. State Variables
let currentPage = 1;
let currentSearch = "";
let currentHouse = "all";
let totalPages = 1;

// 3. Fetch Characters from Potter DB
async function fetchCharacters() {
  loadingText.style.display = "block";
  loadingText.textContent = "Summoning characters...";
  grid.innerHTML = "";
  pagination.classList.add("hidden");

  try {
    // Build the URL with pagination and filters
    let url = `https://api.potterdb.com/v1/characters?page[number]=${currentPage}&page[size]=12`;

    if (currentSearch) {
      // Using the Ransack filter for name search
      url += `&filter[name_cont]=${encodeURIComponent(currentSearch)}`;
    }
    if (currentHouse !== "all") {
      url += `&filter[house_eq]=${currentHouse}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    // The API returns total pages in links, but we can also check if there is a next link
    const hasNext = data.links && data.links.next;

    // If no data is returned (e.g., search yielded 0 results)
    if (!data.data || data.data.length === 0) {
      grid.innerHTML =
        '<p style="grid-column: 1/-1; text-align: center; color: #8a8f98;">No characters found in this corner of the wizarding world.</p>';
      loadingText.style.display = "none";
      pagination.classList.add("hidden");
      return;
    }

    // Render the characters
    renderCharacters(data.data);

    // Update pagination state
    totalPages = hasNext ? currentPage + 1 : currentPage; // Rough estimate
    updatePagination();

    loadingText.style.display = "none";
    pagination.classList.remove("hidden");
  } catch (error) {
    console.error("Fetch Error:", error);
    loadingText.textContent =
      "The Ministry is interfering with our connection. Please try again.";
  }
}

// 4. Render Cards
function renderCharacters(characters) {
  grid.innerHTML = "";

  characters.forEach((char) => {
    const attr = char.attributes;

    // Fallbacks for missing data
    const name = attr.name || "Unknown Character";
    const house = attr.house || "Unknown";
    const species = attr.species || "Unknown";
    const image =
      attr.image || "https://via.placeholder.com/250x300?text=No+Image";

    const card = document.createElement("div");
    card.classList.add("card");

    // Add house class for color coding
    const houseClass = house.toLowerCase().replace(/\s/g, "");

    card.innerHTML = `
            <img src="${image}" alt="${name}" onerror="this.src='https://via.placeholder.com/250x300?text=No+Image'">
            <div class="card-info">
                <h2>${name}</h2>
                <p class="house-${houseClass}">${house}</p>
                <p>${species}</p>
            </div>
        `;

    // Add click event to open modal
    card.addEventListener("click", () => openModal(char));

    grid.appendChild(card);
  });
}

// 5. Open Modal with Details
function openModal(character) {
  const attr = character.attributes;

  // Build a list of details, filtering out empty ones
  const details = [
    { label: "Name", value: attr.name },
    { label: "House", value: attr.house },
    { label: "Species", value: attr.species },
    { label: "Gender", value: attr.gender },
    { label: "Blood Status", value: attr.blood_status },
    { label: "Patronus", value: attr.patronus },
    { label: "Wand", value: attr.wand },
    { label: "Ancestry", value: attr.ancestry }
  ];

  let detailsHTML = "";
  details.forEach((d) => {
    if (d.value) {
      detailsHTML += `
                <div class="detail-row">
                    <span class="detail-label">${d.label}</span>
                    <span class="detail-value">${d.value}</span>
                </div>
            `;
    }
  });

  modalBody.innerHTML = `
        <h2>${attr.name || "Unknown"}</h2>
        ${detailsHTML}
    `;

  modal.classList.remove("hidden");
}

// 6. Update Pagination Buttons
function updatePagination() {
  pageInfo.textContent = `Page ${currentPage}`;
  prevBtn.disabled = currentPage === 1;
  // We disable 'next' if we received less than a full page of results
  nextBtn.disabled = grid.children.length < 12;
}

// 7. Event Listeners
// Search input
searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.trim();
  currentPage = 1; // Reset to page 1 on new search
  fetchCharacters();
});

// House filter
houseFilter.addEventListener("change", () => {
  currentHouse = houseFilter.value;
  currentPage = 1; // Reset to page 1 on new filter
  fetchCharacters();
});

// Pagination
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    fetchCharacters();
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  fetchCharacters();
});

// Close modal
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// 8. Initialize
fetchCharacters();
