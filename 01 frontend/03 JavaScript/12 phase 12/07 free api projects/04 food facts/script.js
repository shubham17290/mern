// 1. DOM Elements
const searchForm = document.getElementById("search-form");
const barcodeInput = document.getElementById("barcode-input");
const loadingText = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const productCard = document.getElementById("product-card");

// Product Detail Elements
const productImage = document.getElementById("product-image");
const productName = document.getElementById("product-name");
const productBrand = document.getElementById("product-brand");
const productQuantity = document.getElementById("product-quantity");
const productIngredients = document.getElementById("product-ingredients");
const nutritionGrid = document.getElementById("nutrition-grid");

// 2. Fetch Data from Open Food Facts
async function fetchFoodData(barcode) {
  // Reset UI
  productCard.classList.add("hidden");
  errorMessage.classList.add("hidden");
  loadingText.classList.remove("hidden");

  try {
    // Using v2 of the API (v0 is older, but v2 is more reliable currently)
    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`
    );
    const data = await response.json();

    // The API returns status: 1 for success, status: 0 for not found
    if (data.status === 0) {
      throw new Error(
        "Product not found in the database. Try another barcode!"
      );
    }

    renderProduct(data.product);
  } catch (error) {
    loadingText.classList.add("hidden");
    errorMessage.textContent = error.message;
    errorMessage.classList.remove("hidden");
  }
}

// 3. Render the Data to the Screen
function renderProduct(product) {
  loadingText.classList.add("hidden");

  // --- HUMAN TOUCH: Fallbacks for messy data ---
  // The API is community-driven, so fields are often missing.
  const name =
    product.product_name || product.product_name_en || "Unknown Product";
  const brand = product.brands || "Unknown Brand";
  const quantity = product.quantity || "";
  const image =
    product.image_front_url ||
    product.image_url ||
    "https://via.placeholder.com/150?text=No+Image";
  const ingredients =
    product.ingredients_text || "No ingredients listed for this product.";

  // Set basic info
  productImage.src = image;
  productImage.alt = name;
  productName.textContent = name;
  productBrand.textContent = brand;
  productQuantity.textContent = quantity;
  productIngredients.textContent = ingredients;

  // --- HUMAN TOUCH: Formatting Nutrition ---
  // We want to look at the nutriments object and safely extract values
  const nutriments = product.nutriments || {};

  // Helper function to format numbers (e.g., "12.5432" -> "12.5")
  const formatNutrient = (value, unit) => {
    if (value === undefined || value === null || value === "") return "N/A";
    return `${parseFloat(value).toFixed(1)}${unit}`;
  };

  const nutritionData = [
    {
      label: "Calories",
      value: formatNutrient(nutriments["energy-kcal_100g"], " kcal"),
      color: "#e53e3e"
    },
    {
      label: "Fat",
      value: formatNutrient(nutriments.fat_100g, "g"),
      color: "#dd6b20"
    },
    {
      label: "Carbs",
      value: formatNutrient(nutriments.carbohydrates_100g, "g"),
      color: "#d69e2e"
    },
    {
      label: "Sugars",
      value: formatNutrient(nutriments.sugars_100g, "g"),
      color: "#805ad5"
    },
    {
      label: "Protein",
      value: formatNutrient(nutriments.proteins_100g, "g"),
      color: "#38a169"
    },
    {
      label: "Salt",
      value: formatNutrient(nutriments.salt_100g, "g"),
      color: "#3182ce"
    }
  ];

  // Clear previous grid
  nutritionGrid.innerHTML = "";

  // Create the grid items
  nutritionData.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("nutrition-item");
    div.innerHTML = `
            <span class="nutrition-value" style="color: ${item.color}">${item.value}</span>
            <span class="nutrition-label">${item.label}</span>
        `;
    nutritionGrid.appendChild(div);
  });

  // Show the card
  productCard.classList.remove("hidden");
}

// 4. Event Listeners
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload
  const barcode = barcodeInput.value.trim();
  if (barcode) {
    fetchFoodData(barcode);
  }
});

// 5. Initialize App
// Load the default barcode from the screenshot on page load
fetchFoodData("737628064502");
