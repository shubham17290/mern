let btn = document.querySelector("button");
let url2 = "https://dog.ceo/api/breeds/image/random";

// 1. Make the event listener callback 'async'
btn.addEventListener("click", async () => {
  let link = await getImages();
  console.log("Image Link:", link);

  let img = document.querySelector("#result");

  // Safety Check 1: Make sure the img element actually exists
  if (!img) {
    console.error("Could not find an element with id='result'");
    return;
  }

  // Safety Check 2: Make sure we got a real URL, not the error string
  if (link && link.startsWith("http")) {
    img.setAttribute("src", link);
  } else {
    console.log("Skipping image update because no valid link was found.");
    // Optional: You could set a default placeholder image here
  }
});

async function getImages() {
  try {
    let res1 = await axios.get(url2);
    return res1.data.message;
  } catch (e) {
    console.log("error : ", e);
    return null; // Return null instead of a string, so we can easily check for it later
  }
}
