// scripts/seed.js — ~100 fake users DB me daalne ke liye (Faker)
// Run: npm run seed        (default exactly 100; SEED_COUNT=50 npm run seed se badal sakte ho)
// Idempotent: purane saare users DELETE karke fresh batch insert karta hai —
// dobara chalane par duplicates/collect nahi hote, hamesha exactly SEED_COUNT rows milte hain.
// NOTE: iska matlab seed purane (real) users bhi uda dega — ye learning project hai, dummy data ke liye hi hai.
require("dotenv").config();

const { faker } = require("@faker-js/faker");
const { v4: uuidv4 } = require("uuid");
const { createPool } = require("../src/config/db");

const MAX_USERS = 1000;
// DB columns: username VARCHAR(50), fullName VARCHAR(100), email VARCHAR(255),
// password VARCHAR(50), avatar VARCHAR(255), phone VARCHAR(30)
const LIMITS = { username: 50, fullName: 100, email: 255, password: 50, avatar: 255, phone: 30 };

function assertValidCount(count) {
  if (!Number.isInteger(count) || count < 1 || count > MAX_USERS) {
    throw new Error(`count must be an integer between 1 and ${MAX_USERS}, got ${count}`);
  }
}

// Local date ko YYYY-MM-DD me lao — toISOString() UTC me convert karke IST me ek din peeche kar deta hai.
function toLocalDateString(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Pure generation (DB nahi chhoota) — isiliye unit test ho sakta hai.
// Returns rows ready for: INSERT INTO user (userId, username, fullName, email, password, avatar, phone, birthdate) VALUES ?
function generateUsers(count = 100) {
  assertValidCount(count);
  const users = [];
  const seenEmails = new Set();
  const seenUsernames = new Set();
  let attempts = 0;

  while (users.length < count && attempts < count * 20) {
    attempts++;
    const username = faker.internet.username().slice(0, LIMITS.username);
    const email = faker.internet.email().slice(0, LIMITS.email);
    if (seenUsernames.has(username.toLowerCase()) || seenEmails.has(email.toLowerCase())) {
      continue; // batch me duplicate retry — unique email column par INSERT IGNORE ki zaroorat hi nahi padegi
    }
    seenUsernames.add(username.toLowerCase());
    seenEmails.add(email.toLowerCase());

    users.push([
      uuidv4(),
      username,
      faker.person.fullName().slice(0, LIMITS.fullName),
      email,
      faker.internet.password({ length: 15 }).slice(0, LIMITS.password),
      faker.image.avatar().slice(0, LIMITS.avatar),
      faker.phone.number({ style: "international" }).slice(0, LIMITS.phone),
      toLocalDateString(faker.date.birthdate({ mode: "age", min: 18, max: 65 })),
    ]);
  }
  if (users.length !== count) {
    throw new Error(`count ${count} ke liye unique users generate nahi ho paye (sirf ${users.length} bane)`);
  }
  return users;
}

async function main() {
  const count = process.env.SEED_COUNT ? Number(process.env.SEED_COUNT) : 100;
  assertValidCount(count);

  const pool = createPool();
  try {
    await pool.query("SELECT 1"); // fail-fast with clear error instead of confusing INSERT error
    const users = generateUsers(count);

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [deleted] = await conn.query("DELETE FROM user");
      const [result] = await conn.query(
        "INSERT INTO user (userId, username, fullName, email, password, avatar, phone, birthdate) VALUES ?",
        [users]
      );
      await conn.commit();
      console.log(
        `✅ Seeded ${result.affectedRows} fake users (purane ${deleted.affectedRows} users clear kiye). Ab total: ${count}`
      );
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error("❌ Seed error:", err.code || "", "-", err.message);
    console.error("Hint: pehle .env set karo aur `npm run init-db` chalao (schema/table banana zaroori hai).");
    process.exitCode = 1;
  });
}

module.exports = { generateUsers };
