// scripts/check-db.js — DB me tables aur users ki jhalak dikhata hai (debugging ke liye)
// Run: npm run check-db
require("dotenv").config();

const mysql = require("mysql2/promise");
const { dbConfig } = require("../src/config/db");

(async () => {
  let conn;
  try {
    conn = await mysql.createConnection(dbConfig());

    const [tables] = await conn.query("SHOW TABLES");
    console.log("📋 Tables:", tables.map((t) => Object.values(t)[0]).join(", ") || "(koi table nahi)");

    // Table ka naam "user" hai (plural "users" nahi) — db/schema.sql dekho
    const [[{ count }]] = await conn.query("SELECT COUNT(*) AS count FROM user");
    console.log(`👥 Total users: ${count}`);

    // PK column "userId" hai (sirf "id" nahi)
    // NOTE: password sirf is local terminal debug script me dikhta hai (fake seeded data hai).
    // Website (/user page) par password KABHI mat dikhana — wahan koi bhi dekh sakta hai.
    const [users] = await conn.query(
      "SELECT userId, fullName, username, email, phone, password, birthdate FROM user LIMIT 10"
    );
    console.table(users);
  } catch (err) {
    console.error("❌ check-db failed:", err.code || "", "-", err.message);
    console.error("Hint: pehle .env set karo, phir `npm run init-db` chalao.");
    process.exitCode = 1;
  } finally {
    if (conn) await conn.end();
  }
})();
