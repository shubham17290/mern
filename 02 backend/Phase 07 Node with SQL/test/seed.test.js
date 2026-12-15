// test/seed.test.js — generateUsers() contract (no DB needed: pure Faker generation)
const test = require("node:test");
const assert = require("node:assert/strict");

const { generateUsers } = require("../scripts/seed");

test("generateUsers(100) returns exactly 100 users with all schema fields", () => {
  const users = generateUsers(100);
  assert.equal(users.length, 100);
  for (const u of users) {
    // [userId, username, fullName, email, password, avatar, phone, birthdate]
    assert.equal(u.length, 8, `row must have 8 columns, got ${u.length}: ${u}`);
    assert.ok(u[0], "userId missing");
    assert.ok(u[1], "username missing");
    assert.ok(u[2], "fullName missing");
    assert.ok(u[3], "email missing");
    assert.ok(u[4], "password missing");
    assert.ok(u[5] && u[5].startsWith("https://"), `avatar must be https URL, got ${u[5]}`);
    assert.ok(u[6], "phone missing");
    const dob = new Date(u[7]);
    assert.ok(!Number.isNaN(dob.getTime()), `birthdate invalid: ${u[7]}`);
    assert.ok(dob < new Date(), "birthdate must be in the past");
  }
});

test("generateUsers emails and usernames are unique within a batch", () => {
  const users = generateUsers(100);
  assert.equal(new Set(users.map((u) => u[3].toLowerCase())).size, 100);
  assert.equal(new Set(users.map((u) => u[1].toLowerCase())).size, 100);
});

test("generateUsers values fit the DB column limits (no truncation errors)", () => {
  for (const u of generateUsers(100)) {
    assert.ok(u[1].length <= 50, `username too long (${u[1].length}): ${u[1]}`);
    assert.ok(u[3].length <= 255, `email too long (${u[3].length})`);
    assert.ok(u[5].length <= 255, `avatar too long (${u[5].length})`);
    assert.ok(u[6].length <= 30, `phone too long (${u[6].length}): ${u[6]}`);
  }
});

test("generateUsers rejects invalid counts", () => {
  assert.throws(() => generateUsers(0), /count/i);
  assert.throws(() => generateUsers(-1), /count/i);
  assert.throws(() => generateUsers(2.5), /count/i);
});
