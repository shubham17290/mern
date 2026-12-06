let h1 = document.querySelector("h1");

function changeColor(color, delay, nextColorChange) {
  setTimeout(() => {
    h1.style.color = color;
    if (nextColorChange) nextColorChange();
  }, delay);
}

changeColor("red", 1000, () => {
  changeColor("orange", 1000, () => {
    changeColor("green", 1000, () => {
      changeColor("yellow", 1000, () => {
        changeColor("blue", 1000);
      });
    });
  });
});

// 1. The Promise-based function
function saveToDb(data) {
  return new Promise((resolve, reject) => {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
      // I've updated the resolve to include the specific data for better logging
      resolve(`success : ${data} was saved`);
    } else {
      reject(`failure : weak connection`);
    }
  });
}

// 2. Promise Chaining (Replaces the Callback Hell)
saveToDb("apna college")
  .then((result) => {
    console.log("Success 1:", result);
    // Returning the next promise passes it down to the next .then()
    return saveToDb("hello world");
  })
  .then((result) => {
    console.log("Success 2:", result);
    return saveToDb("shradha");
  })
  .then((result) => {
    console.log("Success 3:", result);
    console.log("All data saved successfully!");
  })
  .catch((error) => {
    // This single catch handles failures from ANY of the steps above
    console.log("Error:", error);
  });
