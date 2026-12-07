// 1. DOM Elements
const generateBtn = document.getElementById("generate-btn");
const quantitySelect = document.getElementById("quantity-select");
const loadingText = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const userGrid = document.getElementById("user-grid");

// 2. Fetch Fake Data
async function fetchFakeData() {
  // Get selected quantity
  const quantity = quantitySelect.value;

  // Reset UI
  userGrid.innerHTML = "";
  errorMessage.classList.add("hidden");
  loadingText.classList.remove("hidden");
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  try {
    // FIXED: Changed back to the users endpoint and removed the '=2=' typo
    const response = await fetch(
      `https://fakerapi.it/api/v1/users?_quantity=${quantity}`
    );

    if (!response.ok) {
      throw new Error("Failed to generate data.");
    }

    const result = await response.json();

    // The data is inside result.data
    renderUsers(result.data);
  } catch (error) {
    console.error("API Error:", error);
    errorMessage.textContent =
      "Oops! The data generator is taking a nap. Please try again.";
    errorMessage.classList.remove("hidden");
  } finally {
    loadingText.classList.add("hidden");
    generateBtn.disabled = false;
    generateBtn.textContent = "Generate Data ⚡";
  }
}

// 3. Render Users to the Grid
function renderUsers(users) {
  userGrid.innerHTML = "";

  users.forEach((user) => {
    // --- HUMAN TOUCH: Fallback Avatars ---
    const initials = `${user.firstname.charAt(0)}${user.lastname.charAt(0)}`;
    const avatarUrl = user.image
      ? user.image
      : `https://ui-avatars.com/api/?name=${initials}&background=random&color=fff&size=128`;

    // Format Address
    const addressStr = `${user.address.street} ${user.address.buildingNumber}, ${user.address.city}, ${user.address.country}`;

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <img src="${avatarUrl}" alt="${user.firstname}" class="avatar" onerror="this.src='https://ui-avatars.com/api/?name=${initials}&background=random&color=fff&size=128'">
            <h2 class="name">${user.firstname} ${user.lastname}</h2>
            <a href="mailto:${user.email}" class="email">${user.email}</a>

            <div class="details">
                <div class="detail-row">
                    <span class="icon">📞</span>
                    <span class="detail-text">${user.phone}</span>
                </div>
                <div class="detail-row">
                    <span class="icon">📍</span>
                    <span class="detail-text">${addressStr}</span>
                </div>
                <div class="detail-row">
                    <span class="icon">🌐</span>
                    <span class="detail-text">${user.website}</span>
                </div>
            </div>
        `;

    userGrid.appendChild(card);
  });
}

// 4. Event Listeners
generateBtn.addEventListener("click", fetchFakeData);

// 5. Initialize App
fetchFakeData();
