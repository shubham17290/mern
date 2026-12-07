let btn = document.querySelector("button");

// 1. Make the event listener callback 'async'
btn.addEventListener("click", async () => {
  console.log("button was clicked");

  // 2. Use 'await' to wait for the Promise to resolve before logging it
  let fact = await getFacts();
  console.log(fact);
  let p = document.querySelector("#result");
  p.innerText = fact;
});

// 3. Fixed the URL (added the second slash after https:)
let url = "https://catfact.ninja/fact";

async function getFacts() {
  try {
    let res1 = await axios.get(url);
    return res1.data.fact;
  } catch (e) {
    console.log("error : ", e);
    // Good practice: return a fallback value so the caller doesn't get 'undefined'
    return "Failed to fetch fact.";
  }
}
