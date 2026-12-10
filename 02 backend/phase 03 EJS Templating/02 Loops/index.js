const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public/css")));
app.use(express.static(path.join(__dirname, "public/js")));

app.get("/instagram", (req, res) => {
  try {
    const dataPath = path.join(__dirname, "data.json");
    const instaData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

    res.render("instagram", {
      data: instaData // <-- this is what instagram.ejs expects
    });
  } catch (err) {
    console.error("Failed to load data.json:", err);
    res.status(500).send("Unable to load Instagram profile data.");
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/instagram`);
});
