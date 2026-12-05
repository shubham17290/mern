// 1. Select the necessary elements
const form = document.querySelector("form");
const editor = document.getElementById("editor");
const toolbar = document.querySelector(".editor-toolbar");
const hiddenInput = document.getElementById("hidden-content");

// 2. Handle Toolbar Clicks (Bold, Italic, etc.)
toolbar.addEventListener("click", function (event) {
  // Only trigger if a button was clicked
  if (event.target.tagName === "BUTTON") {
    const command = event.target.dataset.command;

    // execCommand is deprecated but still the easiest way to do this in vanilla JS
    document.execCommand(command, false, null);

    // Keep focus inside the editor after clicking a button
    editor.focus();
  }
});

// 3. Handle Form Submission
form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page reload

  // Copy the HTML content from the editor into the hidden input
  hiddenInput.value = editor.innerHTML;

  // Log the final data to the console
  console.log("--- Document Submitted ---");
  console.log("Author:", document.getElementById("user").value);
  console.log("Email:", document.getElementById("email").value);
  console.log("Content (HTML):", editor.innerHTML);
  console.log("Content (Plain Text):", editor.innerText);

  // Optional: Clear the editor after submit
  // editor.innerHTML = "";
});

// 4. The change listener from your previous request
let user = document.querySelector("#user");
user.addEventListener("change", function () {
  console.log("input changed");
  console.log("final value = ", this.value);
});
