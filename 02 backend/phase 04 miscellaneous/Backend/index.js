const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Use ../Frontend to go up from Backend folder
app.use(express.static(path.join(__dirname, "../Frontend")));

// Check files on startup
const folderPath = path.join(__dirname, "../Frontend");
if (fs.existsSync(folderPath)) {
  console.log(
    "📂 Frontend folder ke andar ye files hain:",
    fs.readdirSync(folderPath)
  );
} else {
  console.log("❌ Frontend folder hi nahi mila!");
}

// API Routes
app.get("/search", (req, res) => {
  res.json({ method: "GET", data: req.query });
});

app.post("/register", (req, res) => {
  res.json({ method: "POST", data: req.body });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
