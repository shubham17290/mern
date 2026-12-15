// src/app.js — Express app factory. Pool inject hota hai taaki tests fake pool ke saath routes test kar saken.
// Routes alag file me hain (src/routes/users.js); yahan sirf wiring hai.
const express = require("express");
const path = require("path");
const { createUserRoutes } = require("./routes/users");

function createApp(pool) {
  const app = express();

  // views/ aur public/ project root par hain, isliye src/ se ek level upar (..)
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "..", "views"));
  app.use(express.static(path.join(__dirname, "..", "public")));
  app.use(express.urlencoded({ extended: false })); // HTML forms (edit username) ke liye

  app.use(createUserRoutes(pool));

  // ---------- 404 ----------
  app.use((req, res) => {
    res.status(404).send(`<h1>404 — Page not found</h1><p><a href="/">Go home</a></p>`);
  });

  // ---------- Central error handler (DB/render sab yahi land hota hai, hang nahi hota) ----------
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error("Request error:", err.code || "", "-", err.message);
    res
      .status(500)
      .send(
        "<h1>500 — Something went wrong</h1>" +
          "<p>Database shayad band hai ya setup incomplete hai: <code>.env</code> check karo, phir " +
          "<code>npm run init-db</code> aur <code>npm run seed</code> chalao. Details server console me hain.</p>"
      );
  });

  return app;
}

module.exports = { createApp };
