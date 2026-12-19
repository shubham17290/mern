// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const themeMoon = document.getElementById("theme-moon");
const themeSun = document.getElementById("theme-sun");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeMoon.style.display = isDark ? "none" : "inline";
    themeSun.style.display = isDark ? "inline" : "none";
    // Save preference to localStorage
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Check for saved preference or system preference
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.body.classList.add("dark");
    themeMoon.style.display = "none";
    themeSun.style.display = "inline";
  }
}

// Navbar: highlight the current page link
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  const href = link.getAttribute("href");
  const path = window.location.pathname;
  const isActive =
    path === href ||
    (href === "/listings" &&
      path.startsWith("/listings") &&
      path !== "/listings/new");
  if (isActive) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// Card click handler: redirect to show page
document.querySelectorAll(".card.border-0.position-relative").forEach((card) => {
  card.addEventListener("click", (e) => {
    // Don't redirect if heart button was clicked
    if (e.target.closest(".heart-btn")) return;
    // Redirect to the listing show page
    const link = card.querySelector("a");
    if (link) {
      window.location.href = link.href;
    }
  });
});

// Listing cards: wishlist heart toggle, persisted in localStorage
const WISHLIST_KEY = "explorarlust-wishlist";
function loadWishlist() {
  try {
    const v = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    return new Set(Array.isArray(v) ? v : []);
  } catch {
    return new Set();
  }
}
const wishlist = loadWishlist();
document.querySelectorAll(".heart-btn[data-listing-id]").forEach((btn) => {
  const icon = btn.querySelector("i");
  const id = btn.dataset.listingId;
  const apply = () => {
    const saved = wishlist.has(id);
    icon.classList.toggle("fa-solid", saved);
    icon.classList.toggle("fa-regular", !saved);
    btn.classList.toggle("text-danger", saved);
  };
  apply();
  btn.addEventListener("click", () => {
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]));
    } catch {}
    apply();
  });
});

// Listing images: fallback if the image fails to load
// Keep this URL in sync with DEFAULT_IMAGE in models/listing.js.
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
document.querySelectorAll(".listing-img, .listing-hero").forEach((img) => {
  const useFallback = () => {
    img.src = FALLBACK_IMAGE;
  };
  if (img.complete && img.naturalWidth === 0) useFallback();
  else img.addEventListener("error", useFallback, { once: true });
});

// Delete form: ask before submitting
document.querySelectorAll('form[action*="_method=DELETE"]').forEach((form) => {
  form.addEventListener("submit", (event) => {
    if (!confirm("Are you sure you want to delete this listing?"))
      event.preventDefault();
  });
});
