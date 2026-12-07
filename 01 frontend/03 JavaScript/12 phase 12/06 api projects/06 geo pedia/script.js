// 1. Grab all the DOM elements we need
const grid = document.getElementById("country-grid");
const loadingText = document.getElementById("loading");
const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const modal = document.getElementById("country-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");

let allCountriesData = [];

// --- THE FAIL-SAFE: Backup Data ---
// If the API blocks us, we use this data so the app still works for testing.
const backupData = [
  {
    name: { common: "United States", official: "United States of America" },
    flags: { svg: "https://flagcdn.com/us.svg" },
    capital: ["Washington, D.C."],
    population: 331002651,
    region: "Americas",
    currencies: { USD: { name: "United States dollar", symbol: "$" } }
  },
  {
    name: { common: "Japan", official: "Japan" },
    flags: { svg: "https://flagcdn.com/jp.svg" },
    capital: ["Tokyo"],
    population: 125836021,
    region: "Asia",
    currencies: { JPY: { name: "Japanese yen", symbol: "¥" } }
  },
  {
    name: { common: "France", official: "French Republic" },
    flags: { svg: "https://flagcdn.com/fr.svg" },
    capital: ["Paris"],
    population: 67391582,
    region: "Europe",
    currencies: { EUR: { name: "Euro", symbol: "€" } }
  },
  {
    name: { common: "Brazil", official: "Federative Republic of Brazil" },
    flags: { svg: "https://flagcdn.com/br.svg" },
    capital: ["Brasília"],
    population: 212559409,
    region: "Americas",
    currencies: { BRL: { name: "Brazilian real", symbol: "R$" } }
  },
  {
    name: { common: "Australia", official: "Commonwealth of Australia" },
    flags: { svg: "https://flagcdn.com/au.svg" },
    capital: ["Canberra"],
    population: 25687041,
    region: "Oceania",
    currencies: { AUD: { name: "Australian dollar", symbol: "$" } }
  },
  {
    name: { common: "South Africa", official: "Republic of South Africa" },
    flags: { svg: "https://flagcdn.com/za.svg" },
    capital: ["Pretoria", "Bloemfontein", "Cape Town"],
    population: 59308690,
    region: "Africa",
    currencies: { ZAR: { name: "South African rand", symbol: "R" } }
  },
  {
    name: { common: "India", official: "Republic of India" },
    flags: { svg: "https://flagcdn.com/in.svg" },
    capital: ["New Delhi"],
    population: 1380004385,
    region: "Asia",
    currencies: { INR: { name: "Indian rupee", symbol: "₹" } }
  }
];

// 2. Fetch data from the API
async function fetchCountries() {
  try {
    loadingText.textContent = "Loading countries...";
    loadingText.style.color = "#718096";

    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,currencies"
    );

    // If the API blocks us (429 error), throw an error to trigger the catch block
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();

    allCountriesData = data.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
    loadingText.style.display = "none";
    renderCountries(allCountriesData);
  } catch (error) {
    console.warn("API blocked us. Loading backup data instead.", error);

    // --- HUMAN TOUCH: Load Backup Data ---
    // Show a small warning message at the top
    loadingText.innerHTML = `<span style="color: #e53e3e; font-size: 14px;">⚠️ API is busy. Showing backup data for demonstration.</span>`;

    // Sort backup data and render it
    allCountriesData = backupData.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
    renderCountries(allCountriesData);
  }
}

// 3. Render the country cards
function renderCountries(countries) {
  grid.innerHTML = "";

  if (countries.length === 0) {
    grid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #718096;">No countries found matching your search.</p>';
    return;
  }

  countries.forEach((country) => {
    const capital = country.capital ? country.capital[0] : "N/A";
    const flagUrl = country.flags.svg || country.flags.png;

    const card = document.createElement("div");
    card.classList.add("country-card");

    card.addEventListener("click", () => openModal(country));

    card.innerHTML = `
            <img src="${flagUrl}" alt="Flag of ${country.name.common}" class="flag-img" onerror="this.src='https://via.placeholder.com/150?text=No+Flag'">
            <div class="card-info">
                <h2>${country.name.common}</h2>
                <p><strong>Region:</strong> ${country.region || "Unknown"}</p>
                <p><strong>Capital:</strong> ${capital}</p>
            </div>
        `;

    grid.appendChild(card);
  });
}

// 4. Handle Searching and Filtering
function filterData() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedRegion = regionFilter.value;

  const filteredCountries = allCountriesData.filter((country) => {
    const countryName = country.name?.common?.toLowerCase() || "";

    const matchesSearch = countryName.includes(searchTerm);
    const matchesRegion =
      selectedRegion === "all" || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  renderCountries(filteredCountries);
}

// 5. Handle opening the Modal
function openModal(country) {
  const formattedPop = country.population
    ? country.population.toLocaleString()
    : "Unknown";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol || ""})`)
        .join(", ")
    : "N/A";

  const capital = country.capital ? country.capital.join(", ") : "N/A";
  const flagUrl = country.flags.svg || country.flags.png;

  modalBody.innerHTML = `
        <img src="${flagUrl}" class="modal-flag">
        <h2>${country.name.common}</h2>
        <div class="detail-row">
            <span class="detail-label">Official Name:</span>
            <span class="detail-value">${country.name.official || country.name.common}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Capital:</span>
            <span class="detail-value">${capital}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Population:</span>
            <span class="detail-value">${formattedPop}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Region:</span>
            <span class="detail-value">${country.region || "Unknown"}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Currencies:</span>
            <span class="detail-value">${currencies}</span>
        </div>
    `;

  modal.classList.remove("hidden");
}

// 6. Event Listeners
searchInput.addEventListener("input", filterData);
regionFilter.addEventListener("change", filterData);

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

// 7. Start the App
fetchCountries();
