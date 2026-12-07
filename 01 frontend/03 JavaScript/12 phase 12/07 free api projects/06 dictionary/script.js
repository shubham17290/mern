// 1. DOM Elements
const searchForm = document.getElementById("search-form");
const wordInput = document.getElementById("word-input");
const loadingText = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const resultContainer = document.getElementById("result-container");

// Result Elements
const wordTitle = document.getElementById("word-title");
const phoneticText = document.getElementById("phonetic-text");
const audioBtn = document.getElementById("audio-btn");
const meaningsContainer = document.getElementById("meanings-container");

// 2. Fetch Data
async function fetchWordData(word) {
  // Reset UI states
  resultContainer.classList.add("hidden");
  errorMessage.classList.add("hidden");
  loadingText.classList.remove("hidden");

  try {
    // The API expects the word to be URL encoded (e.g., spaces become %20)
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    );

    // The API returns a 404 if the word doesn't exist
    if (!response.ok) {
      throw new Error(
        "Word not found. Please check your spelling and try again."
      );
    }

    // The API returns an array (sometimes multiple entries for the same word)
    const data = await response.json();

    renderData(data[0]); // We'll just use the first entry to keep it clean
  } catch (error) {
    loadingText.classList.add("hidden");
    errorMessage.textContent = error.message;
    errorMessage.classList.remove("hidden");
  }
}

// 3. Render Data to the Screen
function renderData(entry) {
  loadingText.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  // Set Word Title
  wordTitle.textContent = entry.word;

  // --- HUMAN TOUCH: Phonetics & Audio ---
  // The API returns an array of phonetics. We need to find the one with text and audio.
  let phoneticString = "";
  let audioUrl = "";

  if (entry.phonetics && entry.phonetics.length > 0) {
    // Find the first phonetic that has text
    const textObj = entry.phonetics.find((p) => p.text);
    if (textObj) phoneticString = textObj.text;

    // Find the first phonetic that has an audio URL
    const audioObj = entry.phonetics.find((p) => p.audio && p.audio !== "");
    if (audioObj) audioUrl = audioObj.audio;
  }

  phoneticText.textContent = phoneticString;

  // Handle Audio Button
  if (audioUrl) {
    audioBtn.classList.remove("hidden");
    // We set the onclick directly here to avoid adding multiple listeners
    audioBtn.onclick = () => {
      const audio = new Audio(audioUrl);
      audio.play();
    };
  } else {
    audioBtn.classList.add("hidden");
  }

  // Clear previous meanings
  meaningsContainer.innerHTML = "";

  // --- THE CHALLENGE: Looping through nested data ---
  // The data structure is: entry -> meanings[] -> definitions[]
  entry.meanings.forEach((meaning) => {
    // Create the Part of Speech header
    const posElement = document.createElement("div");
    posElement.classList.add("part-of-speech");
    posElement.textContent = meaning.partOfSpeech;

    const meaningBlock = document.createElement("div");
    meaningBlock.classList.add("meaning-block");
    meaningBlock.appendChild(posElement);

    // Loop through the definitions for this part of speech
    meaning.definitions.forEach((def, index) => {
      const defItem = document.createElement("div");
      defItem.classList.add("definition-item");

      // Build the definition HTML
      let html = `
                <p class="definition-text">
                    <strong>${index + 1}.</strong> ${def.definition}
                </p>
            `;

      // Check if an example sentence exists
      if (def.example) {
        html += `<p class="example-text">"${def.example}"</p>`;
      }

      defItem.innerHTML = html;
      meaningBlock.appendChild(defItem);
    });

    meaningsContainer.appendChild(meaningBlock);
  });
}

// 4. Event Listeners
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent form reload
  const word = wordInput.value.trim();
  if (word) {
    fetchWordData(word);
  }
});

// 5. Initialize App
// Fetch the default word "digital" when the page loads
fetchWordData("digital");
