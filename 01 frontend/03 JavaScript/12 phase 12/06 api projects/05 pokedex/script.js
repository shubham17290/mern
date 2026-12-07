// 1. Grab DOM Elements
const pokedexGrid = document.getElementById("pokedex-grid");
const loadingText = document.getElementById("loading");

// 2. Fetch Data
async function fetchPokemon() {
  try {
    // Step 1: Fetch the initial list of 20 Pokemon.
    // Notice this ONLY returns names and URLs, no images or types!
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data = await response.json();

    // Extract the array of results
    const pokemonList = data.results;

    // --- THE CHALLENGE: Promise.all() ---
    // Step 2: We have an array of URLs. We need to fetch all of them.
    // .map() creates an array of fetch Promises
    const detailPromises = pokemonList.map((pokemon) => {
      // Fetch the specific details for each URL
      return fetch(pokemon.url).then((res) => res.json());
    });

    // Promise.all() waits for ALL the fetch promises to resolve
    // We get back an array of fully detailed pokemon objects
    const detailedPokemon = await Promise.all(detailPromises);

    // Step 3: Render them to the screen
    renderPokemon(detailedPokemon);
  } catch (error) {
    loadingText.textContent =
      "Oops! The Pokémon ran away. Check your connection.";
    console.error("Error fetching data:", error);
  }
}

// 3. Render Cards
function renderPokemon(pokemonArray) {
  // Hide loading text
  loadingText.style.display = "none";
  pokedexGrid.innerHTML = ""; // Clear the grid

  // Loop through the full array of detailed pokemon
  pokemonArray.forEach((pokemon) => {
    // Create Card Container
    const card = document.createElement("div");
    card.classList.add("card");

    // Get Official Artwork (looks better than the default sprite)
    // Fallback to default sprite if official artwork isn't there
    const imageUrl =
      pokemon.sprites.other["official-artwork"].front_default ||
      pokemon.sprites.front_default;

    // Get Primary Type
    const primaryType = pokemon.types[0].type.name;

    // Insert HTML inside the card
    card.innerHTML = `
            <img src="${imageUrl}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <span class="type-badge type-${primaryType}">${primaryType}</span>
        `;

    // Add to grid
    pokedexGrid.appendChild(card);
  });
}

// 4. Initialize
fetchPokemon();
