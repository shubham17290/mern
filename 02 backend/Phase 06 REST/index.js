const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

// Parse form data sent by the browser (for POST requests later)
app.use(express.urlencoded({ extended: true }));

// Set EJS as the view (template) engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files from the "public" folder.
// This is what makes /style.css reachable, so the <link> in index.ejs works:
//   index.ejs  ->  GET /style.css  ->  public/style.css
app.use(express.static(path.join(__dirname, "public")));

// In-memory data: acts like our database for now
let posts = [
  {
    username: "upmacollege",
    content: "coding matlab apna college!"
  },
  {
    username: "shradhakapra",
    content: "hard work paves the road for success"
  },
  {
    username: "rahulakumar",
    content: "Got selected for my 1st internship today!"
  }
];

// REST API Routes

// GET / -> redirect to the posts list (fixes 404 on root)
app.get("/", (req, res) => {
  res.redirect("/posts");
});

// GET /posts -> show all posts on index.ejs
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.listen(port, () => {
  console.log(`listening to port : ${port}`);
});
