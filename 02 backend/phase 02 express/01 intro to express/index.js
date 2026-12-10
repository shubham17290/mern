const express = require("express");

const app = express();
const port = 8080;

/* ---------------- 1. MIDDLEWARE ---------------- */

app.use((req, res, next) => {
  console.log("request received:", req.method, req.originalUrl);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- 2. ROUTES ---------------- */

// Home
app.get("/", (req, res) => {
  res.json({
    message: "Hello World!",
    author: "Shubham Maurya",
    learning: "Express.js",
    note: "hello, I am root too!"
  });
});

// Query route — MUST be above "/:fruit"
app.get("/search", (req, res) => {
  console.log("query:", req.query);
  res.json({ route: "/search", query: req.query, results: [] });
});

// Static routes — above "/:fruit"
app.get("/apple", (req, res) =>
  res.json({ fruit: "apple", message: "you contacted apple path" })
);
app.get("/orange", (req, res) =>
  res.json({ fruit: "orange", message: "you contacted orange path" })
);
app.get("/banana", (req, res) =>
  res.json({ fruit: "banana", message: "you contacted banana path" })
);

// Path params
app.get("/user/:username", (req, res) => {
  res.json({
    route: "/user/:username",
    username: req.params.username,
    message: `Hello, ${req.params.username}!`
  });
});

app.get("/user/:username/:id", (req, res) => {
  const { username, id } = req.params;
  res.json({ route: "/user/:username/:id", username, id });
});

app.get("/posts/:year/:slug", (req, res) => {
  res.json({
    route: "/posts/:year/:slug",
    year: req.params.year,
    slug: req.params.slug
  });
});

// Digits-only order id — NO ":orderId(\\d+)" (crashes Express 5)
app.get("/order/:orderId", (req, res) => {
  if (!/^\d+$/.test(req.params.orderId)) {
    return res.status(400).json({ error: "orderId must be digits only" });
  }
  res.json({ route: "/order/:orderId", orderId: Number(req.params.orderId) });
});

// Optional param — split into two routes (safe on Express 4 & 5, no ":name?")
const fruitHandler = (req, res) => {
  res.json({ route: "/fruit/:name?", fruit: req.params.name || "any fruit" });
};
app.get("/fruit", fruitHandler);
app.get("/fruit/:name", fruitHandler);

// Catch-all param — LAST among GETs
app.get("/:fruit", (req, res) => {
  res.json({
    route: "/:fruit",
    requested: req.params.fruit,
    message: `You requested the fruit: ${req.params.fruit}`
  });
});

// POST
app.post("/", (req, res) => {
  res.json({ method: "POST", body: req.body, message: "Got a POST request" });
});

/* ---------------- 3. 404 (last middleware) ---------------- */

app.use((req, res) => {
  res.status(404).json({
    status: 404,
    error: "Not Found",
    method: req.method,
    path: req.originalUrl
  });
});

/* ---------------- 4. ERROR HANDLER (must be last, 4 args) ---------------- */

app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);
  res.status(err.status || 500).json({
    status: err.status || 500,
    error: err.message || "Internal Server Error"
  });
});

/* ---------------- 5. LISTEN (very bottom) ---------------- */

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
