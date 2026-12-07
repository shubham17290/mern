// 1. Grab DOM Elements
const grid = document.getElementById("movie-grid");
const loadingText = document.getElementById("loading");
const sortSelect = document.getElementById("sort-select");

// Global variable to hold our movies so we don't have to fetch them again when sorting
let allMovies = [];

// 2. Fetch the Ghibli Data
async function fetchMovies() {
  try {
    const response = await fetch("https://ghibliapi.vercel.app/films");
    allMovies = await response.json();

    // Hide loading text
    loadingText.style.display = "none";

    // Initial render
    renderMovies(allMovies);
  } catch (error) {
    loadingText.textContent =
      "Failed to load the vault. Check your connection.";
    console.error("Fetch Error:", error);
  }
}

// 3. Render the Cards
function renderMovies(movies) {
  grid.innerHTML = ""; // Clear the grid

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("card");

    // The Ghibli API provides a banner and an image. We'll use the poster image.
    // (Sometimes the image URL can be a bit slow, but it's worth the wait!)
    card.innerHTML = `
            <img src="${movie.image}" alt="Poster for ${movie.title}" loading="lazy">
            <div class="card-info">
                <h2>${movie.title}</h2>
                <div class="meta">
                    <span>${movie.release_date} • Dir. ${movie.director}</span>
                    <span class="score-badge">🍅 ${movie.rt_score}%</span>
                </div>
            </div>
        `;

    grid.appendChild(card);
  });
}

// 4. The Challenge: Sorting Logic
function handleSort() {
  const sortValue = sortSelect.value;

  // We use [...allMovies] to create a copy of the array.
  // This prevents us from mutating the original data accidentally.
  let sortedMovies = [...allMovies];

  switch (sortValue) {
    case "date-asc":
      // The API returns dates as strings (e.g., "1986"), so we convert to Numbers
      sortedMovies.sort(
        (a, b) => Number(a.release_date) - Number(b.release_date)
      );
      break;
    case "date-desc":
      sortedMovies.sort(
        (a, b) => Number(b.release_date) - Number(a.release_date)
      );
      break;
    case "score-desc":
      // RT scores are also strings, convert to Numbers to sort properly
      sortedMovies.sort((a, b) => Number(b.rt_score) - Number(a.rt_score));
      break;
    case "score-asc":
      sortedMovies.sort((a, b) => Number(a.rt_score) - Number(b.rt_score));
      break;
    case "default":
    default:
      // If default is selected, we don't sort. Just use the original order.
      break;
  }

  // Re-render the grid with the sorted array
  renderMovies(sortedMovies);
}

// 5. Event Listeners
// Listen for changes on the dropdown
sortSelect.addEventListener("change", handleSort);

// 6. Initialize
fetchMovies();
