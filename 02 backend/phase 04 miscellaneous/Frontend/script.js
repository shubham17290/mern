// --- GET Form Handler ---
async function handleGet(e) {
  e.preventDefault();

  const form = e.target;
  const queryString = new URLSearchParams(new FormData(form)).toString();

  try {
    const response = await fetch(`${form.action}?${queryString}`);
    const result = await response.json();

    document.getElementById("get-output").textContent = JSON.stringify(
      result,
      null,
      2
    );
  } catch (error) {
    console.error("GET Error:", error); // ✅ Added for debugging
    document.getElementById("get-output").textContent =
      "Error: Server se connect nahi ho paya.";
  }
}

// --- POST Form Handler ---
async function handlePost(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new URLSearchParams(new FormData(form));

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData
    });
    const result = await response.json();

    document.getElementById("post-output").textContent = JSON.stringify(
      result,
      null,
      2
    );
  } catch (error) {
    console.error("POST Error:", error); // ✅ Added for debugging
    document.getElementById("post-output").textContent =
      "Error: Server se connect nahi ho paya.";
  }
}
