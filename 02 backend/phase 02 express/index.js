const express = require("express");
const app = express();
const port = 8080;

// 1. Define your routes first
// and ye response hai request ka
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// 2. Define your middleware next
// browser listen krr raha hai (Actually, this is a catch-all middleware)
app.use((req, res) => {
  console.log("request received");
  // IMPORTANT: You must send a response here, otherwise the request will hang.
  // Since this is at the end, it acts as a 404 Not Found handler.
  res.status(404).send("Page Not Found");
});

// 3. Start the server LAST
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
