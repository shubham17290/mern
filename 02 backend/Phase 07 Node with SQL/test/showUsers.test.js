// test/showUsers.test.js — showUsers.ejs rendering contract (no DB needed)
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const ejs = require("ejs");

const VIEW = path.join(__dirname, "..", "views", "showUsers.ejs");

function fakeUsers(n) {
  return Array.from({ length: n }, (_, i) => ({
    userId: `id-${i}`,
    username: `user${i}`,
    fullName: `Person ${i}`,
    email: `person${i}@example.com`,
    avatar: `https://example.com/avatar-${i}.png`,
    phone: `555-01${String(i).padStart(2, "0")}`,
    birthdate: new Date("1990-01-15"),
    registeredAt: new Date("2024-01-01T10:00:00"),
  }));
}

test("showUsers.ejs renders one card per user with name, email, avatar, username, phone", async () => {
  const html = await ejs.renderFile(VIEW, { users: fakeUsers(100) });
  assert.equal((html.match(/user-card/g) || []).length, 100);
  assert.ok(html.includes("Person 0"), "fullName missing");
  assert.ok(html.includes("person99@example.com"), "last email missing");
  assert.ok(html.includes("https://example.com/avatar-42.png"), "avatar missing");
  assert.ok(html.includes("@user42"), "username handle missing");
  assert.ok(html.includes("555-0142"), "phone missing");
  assert.ok(html.includes("100"), "total count missing");
});

test("showUsers.ejs escapes HTML in user fields (no XSS via Faker data)", async () => {
  const evil = [{ ...fakeUsers(1)[0], username: "<script>alert(1)</script>", fullName: "<b>x</b>" }];
  const html = await ejs.renderFile(VIEW, { users: evil });
  assert.ok(!html.includes("<script>alert(1)</script>"), "raw username HTML leaked");
  assert.ok(html.includes("&lt;script&gt;"), "username was not escaped");
});

test("showUsers.ejs shows empty state and no cards when there are no users", async () => {
  const html = await ejs.renderFile(VIEW, { users: [] });
  assert.equal((html.match(/user-card/g) || []).length, 0);
  assert.match(html, /npm run seed/);
});
