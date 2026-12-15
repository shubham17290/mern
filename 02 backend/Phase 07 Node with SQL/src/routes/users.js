// src/routes/users.js — saare user routes. Pool factory se inject hota hai
// (createApp(pool) -> createUserRoutes(pool)) taaki tests fake pool ke saath chal saken.
const express = require("express");

function createUserRoutes(pool) {
  const router = express.Router();

  // ---------- Home (total users count) ----------
  router.get("/", async (req, res, next) => {
    try {
      const [[row]] = await pool.query("SELECT COUNT(*) AS total FROM user");
      res.render("home", { count: row?.total ?? 0 });
    } catch (err) {
      next(err);
    }
  });

  // ---------- All users ----------
  router.get("/user", async (req, res, next) => {
    try {
      // Sirf needed columns — password DB se fetch hi nahi hota (SELECT * kabhi use mat karo)
      const [rows] = await pool.query(
        "SELECT userId, username, fullName, email, phone, avatar, birthdate, registeredAt FROM user ORDER BY registeredAt DESC, username ASC"
      );
      res.render("showUsers", { users: rows });
    } catch (err) {
      next(err);
    }
  });

  // ---------- Edit username ----------
  router.post("/user/:userId/username", async (req, res, next) => {
    try {
      const username = (req.body?.username || "").trim();
      if (!username) {
        return res
          .status(400)
          .send(`<h1>400 — Username khaali nahi ho sakta</h1><p><a href="/user">← Back to users</a></p>`);
      }
      if (username.length > 50) {
        return res
          .status(400)
          .send(`<h1>400 — Username bahut lamba hai (max 50 characters)</h1><p><a href="/user">← Back to users</a></p>`);
      }

      const [result] = await pool.query("UPDATE user SET username = ? WHERE userId = ?", [
        username,
        req.params.userId,
      ]);
      if (result.affectedRows === 0) {
        // MySQL me same value UPDATE karne par affectedRows 0 aata hai (changed rows count hote hain).
        // Isliye user exist karta hai ya nahi, SELECT se confirm karo — warna bina change kiye Save par galat 404 aayega.
        const [rows] = await pool.query("SELECT userId FROM user WHERE userId = ?", [req.params.userId]);
        if (rows.length === 0) {
          return res
            .status(404)
            .send(`<h1>404 — User not found</h1><p><a href="/user">← Back to users</a></p>`);
        }
      }

      res.redirect(303, "/user");
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { createUserRoutes };
