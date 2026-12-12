// theme.js — Light / Dark / System theme toggler ki logic
// Choice localStorage mein save hoti hai, isliye page refresh / dusre page par bhi theme yaad rehta hai.

(function () {
  // User ke OS/browser ki setting check karo
  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  // Mode ko asal theme (light/dark) mein badlo
  function resolve(mode) {
    return mode === "system" ? systemTheme() : mode;
  }

  // Theme apply karo + saare dropdowns ka selected value sync karo
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", resolve(mode));
    document.querySelectorAll(".theme-select").forEach(function (sel) {
      sel.value = mode;
    });
  }

  // Saved theme padho, kuch save nahi hai to default "system"
  var saved = localStorage.getItem("theme") || "system";
  applyTheme(saved);

  // Dropdown change hone par: save karo + apply karo
  document.querySelectorAll(".theme-select").forEach(function (sel) {
    sel.addEventListener("change", function (e) {
      localStorage.setItem("theme", e.target.value);
      applyTheme(e.target.value);
    });
  });

  // Agar user System mode par hai aur OS ki theme badle, to page khud update ho jayega
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", function () {
      if ((localStorage.getItem("theme") || "system") === "system") {
        applyTheme("system");
      }
    });
})();
