// src/index.js — server entry point (pool banao, DB ping karo, listen karo)
// Fake users yahan insert NAHI hote (server start par DB mutate nahi karte):  npm run seed
require("dotenv").config();

const { createApp } = require("./app");
const { createPool, pingPool } = require("./config/db");

const pool = createPool();
const app = createApp(pool);
const PORT = process.env.PORT || 8080;

if (!process.env.DB_PASSWORD) {
  console.warn(
    "⚠️  DB_PASSWORD set nahi hai! .env file banao (.env.example dekho) — bina uske DB connection fail hoga."
  );
}

const server = app.listen(PORT, async () => {
  console.log(`🚀 server is listening on port ${PORT}`);
  try {
    await pingPool(pool);
    console.log("✅ Database connected");
  } catch (err) {
    console.error(
      `❌ Database connect nahi hua (${err.code || err.message}). .env check karo, MySQL chal raha hai?, phir: npm run init-db`
    );
  }
});

// Ctrl+C / graceful shutdown par pool band karo (connections leak na hon)
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(async () => {
      await pool.end().catch(() => {});
      process.exit(0);
    });
  });
}
