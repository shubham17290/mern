function printHelloWorld() {
  let count = 0; // Initialize counter

  // setInterval runs the callback function every 2000 milliseconds (2 seconds)
  const intervalId = setInterval(() => {
    console.log("Hello World");
    count++; // Increment counter

    // Check if it has printed 5 times
    if (count === 5) {
      clearInterval(intervalId); // Stop the interval
      console.log("Finished printing 5 times!");
    }
  }, 2000);
}

// Call the function
printHelloWorld();
