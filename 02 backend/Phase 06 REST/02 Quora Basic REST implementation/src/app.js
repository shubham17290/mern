// Express app ki setup — server yahan start NAHI hota, wo server.js mein hai.
// app ko alag rakhne se baad mein test karna aasan hoga.

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");

const postsRouter = require("./routes/posts.routes");

const app = express();

// ---------- Middleware ----------
app.use(express.urlencoded({ extended: true })); // form data padhne ke liye
// HTML form sirf GET/POST bhej sakta hai, isliye _method se PATCH/DELETE chalega.
app.use(methodOverride("_method"));

// ---------- Views & static files ----------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));
app.use(express.static(path.join(__dirname, "..", "public")));

// ---------- Routes ----------
app.get("/", (req, res) => {
  res.redirect("/posts");
});

app.use("/posts", postsRouter);

module.exports = app;
