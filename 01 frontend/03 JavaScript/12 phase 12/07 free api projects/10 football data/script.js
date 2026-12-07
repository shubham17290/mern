// 1. DOM Elements
const competitionsGrid = document.getElementById("competitions-grid");
const loadingText = document.getElementById("loading");
const refreshBtn = document.getElementById("refresh-btn");
const apiWarning = document.getElementById("api-warning");

// --- 🚨 YOUR API KEY GOES HERE 🚨 ---
// Get a free key at: https://www.football-data.org/client/register
// If you leave this as 'YOUR_API_KEY_HERE', the app will automatically use Fallback Data.
const API_KEY = "YOUR_API_KEY_HERE";

// --- THE FAIL-SAFE: Backup Data ---
// If the API fails (no key, rate limit, or CORS), we show the top leagues.
const fallbackCompetitions = [
  {
    id: 2021,
    name: "Premier League",
    area: { name: "England" },
    code: "PL",
    emblem: "https://crests.football-data.org/PL.png"
  },
  {
    id: 2014,
    name: "Primera Division (La Liga)",
    area: { name: "Spain" },
    code: "PD",
    emblem: "https://crests.football-data.org/PD.png"
  },
  {
    id: 2002,
    name: "Bundesliga",
    area: { name: "Germany" },
    code: "BL1",
    emblem: "https://crests.football-data.org/BL1.png"
  },
  {
    id: 2019,
    name: "Serie A",
    area: { name: "Italy" },
    code: "SA",
    emblem: "https://crests.football-data.org/SA.png"
  },
  {
    id: 2015,
    name: "Ligue 1",
    area: { name: "France" },
    code: "FL1",
    emblem: "https://crests.football-data.org/FL1.png"
  },
  {
    id: 2001,
    name: "UEFA Champions League",
    area: { name: "Europe" },
    code: "CL",
    emblem: "https://crests.football-data.org/CL.png"
  }
];

// 2. Fetch Competitions
async function fetchCompetitions() {
  // Reset UI
  loadingText.classList.remove("hidden");
  apiWarning.classList.add("hidden");
  competitionsGrid.innerHTML = "";
  refreshBtn.disabled = true;
  refreshBtn.textContent = "Loading...";

  // If the user hasn't put in an API key, use the fallback immediately
  if (API_KEY === "YOUR_API_KEY_HERE") {
    setTimeout(() => {
      showWarning(
        "⚠️ No API Key provided. Showing mock data so you can test the UI."
      );
      renderCompetitions(fallbackCompetitions);
    }, 800); // Small delay to show the loading state
    return;
  }

  try {
    // Note: Using the /v4/ endpoint with HTTPS
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/",
      {
        method: "GET",
        headers: {
          // The API requires the key in this specific header
          "X-Auth-Token": API_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();

    // The API returns an object with a "competitions" array
    if (data.competitions && data.competitions.length > 0) {
      renderCompetitions(data.competitions);
    } else {
      throw new Error("No competitions found.");
    }
  } catch (error) {
    console.warn("Fetch failed, using fallback data.", error);
    showWarning(
      "⚠️ API request failed (Rate limit or CORS issue). Showing mock data."
    );
    renderCompetitions(fallbackCompetitions);
  } finally {
    loadingText.classList.add("hidden");
    refreshBtn.disabled = false;
    refreshBtn.textContent = "Refresh Leagues 🔄";
  }
}

// 3. Render Data
function renderCompetitions(competitions) {
  competitionsGrid.innerHTML = "";

  // Filter out some non-league competitions to keep it clean
  const leaguesToShow = competitions.filter(
    (comp) =>
      comp.type === "LEAGUE" || comp.type === "CUP" || comp.code === "CL"
  );

  leaguesToShow.forEach((comp) => {
    // Fallback for missing emblems
    const emblemUrl =
      comp.emblem ||
      `https://ui-avatars.com/api/?name=${comp.code}&background=random&color=fff&size=128`;

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <div class="emblem-container">
                <img src="${emblemUrl}" alt="${comp.name} logo" onerror="this.src='https://via.placeholder.com/70?text=⚽'">
            </div>
            <div class="card-info">
                <span class="area">${comp.area.name}</span>
                <h2>${comp.name}</h2>
                <span class="code">${comp.code}</span>
            </div>
        `;

    competitionsGrid.appendChild(card);
  });
}

// 4. Helper Function to show warning
function showWarning(message) {
  apiWarning.textContent = message;
  apiWarning.classList.remove("hidden");
  loadingText.classList.add("hidden");
  refreshBtn.disabled = false;
  refreshBtn.textContent = "Refresh Leagues 🔄";
}

// 5. Event Listeners
refreshBtn.addEventListener("click", fetchCompetitions);

// 6. Initialize App
fetchCompetitions();
