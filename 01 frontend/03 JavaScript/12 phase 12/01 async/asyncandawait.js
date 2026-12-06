// 1. Select the element (change 'h1' to 'h2' if that's what your HTML has)
let h1 = document.querySelector("h1");

// 2. Promise-based function
function changeColor(color, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      h1.style.color = color;
      resolve(`Color changed to ${color}`);
    }, delay);
  });
}

// 3. Async/Await function to run the sequence
async function runColorSequence() {
  try {
    // The code waits here for 1 second before moving to the next line
    await changeColor("red", 1000);

    await changeColor("orange", 1000);

    await changeColor("green", 1000);

    await changeColor("yellow", 1000);

    await changeColor("blue", 1000);

    console.log("Animation finished!");
  } catch (error) {
    // If any of the color changes fail, it will catch the error here
    console.error("An error occurred:", error);
  }
}

// 4. Call the function to start the sequence
runColorSequence();
