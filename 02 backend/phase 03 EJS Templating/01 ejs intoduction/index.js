const express = require("express");
const app = express();
const path = require("path");

// 1. Import the dummy data for the Instagram route
// (Assuming data.json exists in your root folder)
const instaData = require("./data.json");

const port = 8080;

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ✅ FIX: Removed public folder middleware.
// Custom route to serve instagram.js from the root directory instead.
app.get("/instagram.js", (req, res) => {
  res.sendFile(path.join(__dirname, "instagram.js"));
});

// Home Route
app.get("/", (req, res) => {
  res.render("home", {
    heading: "Welcome to the App",
    subtitle: "Building cool things with EJS",
    features: [
      { title: "Fast", text: "This app is super fast." },
      { title: "Secure", text: "Your data is safe here." },
      { title: "Responsive", text: "Looks great on mobile." }
    ],
    year: new Date().getFullYear(),
    appName: "MyProject"
  });
});

// Hello Route
app.get("/hello", (req, res) => {
  res.send("hello");
});

// Roll Dice Route
app.get("/rolldice", (req, res) => {
  let diceValue = Math.floor(Math.random() * 6) + 1;
  res.render("rolldice", { diceValue });
});

// Instagram Route (FIXED)
app.get("/ig/:username", (req, res) => {
  let { username } = req.params;

  // Look up the user in your data.json file
  let userData = instaData[username];

  // FIX: Add a check to see if the user actually exists in your database
  if (!userData) {
    // You can send a simple message, or render a dedicated 404 page
    return res.status(404).send(`<h1>User "${username}" not found!</h1>`);
  }

  // Pass both the username and the userData to the EJS file
  res.render("instagram", { username, userData });
});

// Start Server
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
