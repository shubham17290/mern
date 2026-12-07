let url = "https:/catfact.ninja/fact";

// 'async' marks this function as asynchronous.
// It allows the use of the 'await' keyword inside it.
async function getFacts() {
  // 'try...catch' is used for error handling.
  // If any network request or parsing fails inside the 'try' block,
  // the code will immediately jump to the 'catch' block.
  try {
    // 1. 'fetch(url)' starts an HTTP request to the given URL.
    // 2. It returns a Promise.
    // 3. 'await' pauses the function execution until that Promise resolves
    //    into a Response object (stored in 'res1').
    let res1 = await fetch(url);

    // 1. '.json()' is a method on the Response object that reads the body stream.
    // 2. It also returns a Promise (because reading the stream takes time).
    // 3. 'await' pauses execution again until the JSON is fully parsed
    //    into a JavaScript object/array (stored in 'data1').
    let data1 = await res1.json();

    // Log the parsed data from the first request to the console.
    console.log("data1 - ", data1);

    // --- The code below does the exact same thing a second time ---

    // Initiate a second request to the same (or different) 'url'
    // and wait for the raw response.
    let res2 = await fetch(url);

    // Parse the second response as JSON and wait for it to finish.
    let data2 = await res2.json();

    // Log the parsed data from the second request.
    console.log("data2 - ", data2);
  } catch (e) {
    // If ANY error occurs in the 'try' block above
    // (e.g., no internet connection, invalid URL, or invalid JSON),
    // the error object is caught here as 'e'.
    console.log("error : ", e);
  }
}

// Note: The variable 'url' is used in this function but is not defined
// within this snippet. It is assumed to be defined globally or passed in elsewhere.
