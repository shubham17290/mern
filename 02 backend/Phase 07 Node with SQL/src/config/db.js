// src/config/db.js — shared MySQL config + connection pool (src/index.js, scripts/seed.js, scripts/init-db.js sab yahi use karte hain)
// Pehle har file apna single connection banati thi: DB down ho toh queries hang ho jati thi.
// Pool + connectTimeout se queries fail-fast hoti hain (hang nahi) aur dead connections recover hote hain.
const mysql = require("mysql2/promise");

function dbConfig({ withDatabase = true } = {}) {
  const config = {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    connectTimeout: 10000, // 10s me connect nahi hua toh error, hamesha ke liye hang nahi
    waitForConnections: true,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  };
  if (withDatabase) {
    config.database = process.env.DB_NAME || "mysql2";
    config.connectionLimit = 10;
  }
  return config;
}

function createPool() {
  return mysql.createPool(dbConfig());
}

async function pingPool(pool) {
  await pool.query("SELECT 1");
}

module.exports = { dbConfig, createPool, pingPool };
