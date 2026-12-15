// scripts/init-db.js — db/schema.sql se database + table banata hai, aur PURANI table me missing columns add karta hai
// Run: npm run init-db  (project root se chalao — .env wahi se load hota hai)
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const { dbConfig } = require("../src/config/db");

// CREATE TABLE IF NOT EXISTS purani table ko upgrade nahi karta — isliye ye migration step hai.
const NEW_COLUMNS = [
  ["fullName", "ADD COLUMN fullName VARCHAR(100)"],
  ["phone", "ADD COLUMN phone VARCHAR(30)"],
];

async function ensureColumns(connection, database) {
  for (const [column, ddl] of NEW_COLUMNS) {
    const [rows] = await connection.query(
      "SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'user' AND COLUMN_NAME = ?",
      [database, column]
    );
    if (rows.length === 0) {
      await connection.query(`ALTER TABLE user ${ddl}`);
      console.log(`✅ Added missing column: ${column}`);
    }
  }

  // schema.sql me email VARCHAR(255) hai — purani table me VARCHAR(50) ho toh widen karo (schema = live DB)
  const [[emailCol]] = await connection.query(
    "SELECT CHARACTER_MAXIMUM_LENGTH AS len FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'user' AND COLUMN_NAME = 'email'",
    [database]
  );
  if (emailCol && emailCol.len < 255) {
    await connection.query("ALTER TABLE user MODIFY email VARCHAR(255) UNIQUE");
    console.log("✅ Widened email column to VARCHAR(255)");
  }
}

(async () => {
  const database = process.env.DB_NAME || "mysql2";
  if (!/^[A-Za-z0-9_]+$/.test(database)) {
    console.error(`❌ Invalid DB_NAME "${database}" — sirf letters, numbers aur underscore allowed hai.`);
    process.exitCode = 1;
    return;
  }

  let connection;
  try {
    connection = await mysql.createConnection({
      ...dbConfig({ withDatabase: false }),
      multipleStatements: true, // db/schema.sql me CREATE DATABASE + USE + CREATE TABLE ek saath hain
    });

    // __dirname use karo taaki script kahin se bhi chalao, db/schema.sql hamesha mile
    const sql = fs.readFileSync(path.join(__dirname, "..", "db", "schema.sql"), "utf8");
    await connection.query(sql);
    await connection.query(`USE \`${database}\``);
    await ensureColumns(connection, database);

    const [rows] = await connection.query("SELECT COUNT(*) AS total FROM user");
    console.log(`✅ Database "${database}" and table "user" ready (${rows[0].total} users abhi hain). Ab chalao: npm run seed`);
  } catch (err) {
    console.error("❌ Error:", err.code || "", "-", err.message);
    console.error("Hint: MySQL chal raha hai? .env me DB_PASSWORD sahi hai? (.env.example copy karo)");
    process.exitCode = 1;
  } finally {
    if (connection) await connection.end();
  }
})();
