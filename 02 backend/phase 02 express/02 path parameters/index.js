const express = require("express");

const app = express();
const port = 8080;

/* ================================================================== *
 * 1. MIDDLEWARE  (order: logging → parsers → routes → 404 → errors)
 * ================================================================== */

app.use((req, res, next) => {
  console.log("request received:", req.method, req.originalUrl);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================================================================== *
 * 2. ROUTES
 *    Golden rule: specific  →  parameterised  →  catch-all
 * ================================================================== */

// ---------- Home ----------
app.get("/", (req, res) => {
  res.json({
    message: "Hello World!",
    author: "Shubham Maurya",
    learning: "Express.js",
    note: "hello, I am root too!"
  });
});

// ---------- Query-string route ----------
// MUST be above "/:fruit", otherwise /search becomes "fruit: search"
app.get("/search", (req, res) => {
  console.log("query:", req.query);
  res.json({
    route: "/search",
    query: req.query,
    results: []
  });
});

// ---------- Static routes ----------
app.get("/apple", (req, res) =>
  res.json({ fruit: "apple", message: "you contacted apple path" })
);

app.get("/orange", (req, res) =>
  res.json({ fruit: "orange", message: "you contacted orange path" })
);

app.get("/banana", (req, res) =>
  res.json({ fruit: "banana", message: "you contacted banana path" })
);

// ---------- Path-parameter routes ----------

// GET /user/shubham
app.get("/user/:username", (req, res) => {
  res.json({
    route: "/user/:username",
    username: req.params.username,
    message: `Hello, ${req.params.username}!`
  });
});

// GET /user/shubham/42
app.get("/user/:username/:id", (req, res) => {
  const { username, id } = req.params;
  res.json({ route: "/user/:username/:id", username, id });
});

// GET /posts/2024/hello-world
app.get("/posts/:year/:slug", (req, res) => {
  res.json({
    route: "/posts/:year/:slug",
    year: req.params.year,
    slug: req.params.slug
  });
});

// GET /order/123   (digits only)
app.param("orderId", (req, res, next, orderId) => {
  if (!/^\d+$/.test(orderId)) {
    return res.status(400).send("Invalid order ID – must be a number");
  }

  next();
});

app.get("/order/:orderId", (req, res) => {
  res.json({
    route: "/order/:orderId",
    orderId: Number(req.params.orderId)
  });
});

// GET /fruit  and  GET /fruit/apple   (optional param)
app.get("/fruit{/:name}", (req, res) => {
  const name = req.params.name || "any fruit";

  res.json({
    route: "/fruit{/:name}",
    fruit: name
  });
});

// ---------- Catch-all param ----------
// LAST among GETs: /kiwi, /mango, ...  (apple/orange/banana already won above)
app.get("/:fruit", (req, res) => {
  res.json({
    route: "/:fruit",
    requested: req.params.fruit,
    message: `You requested the fruit: ${req.params.fruit}`
  });
});

// ---------- POST ----------
app.post("/", (req, res) => {
  res.json({
    method: "POST",
    body: req.body,
    message: "Got a POST request"
  });
});

/* ================================================================== *
 * 3. 404 HANDLER  — must be the last middleware
 * ================================================================== */
app.use((req, res) => {
  res.status(404).json({
    status: 404,
    error: "Not Found",
    method: req.method,
    path: req.originalUrl
  });
});

/* ================================================================== *
 * 4. ERROR HANDLER  — 4 args, always last
 * ================================================================== */
app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);
  res.status(err.status || 500).json({
    status: err.status || 500,
    error: err.message || "Internal Server Error"
  });
});

/* ================================================================== *
 * 5. LISTEN — at the very bottom, after every route is registered
 * ================================================================== */
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
