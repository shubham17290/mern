// test/routes.test.js — Express routes with an injected fake pool (no MySQL needed)
const test = require("node:test");
const assert = require("node:assert/strict");

const { createApp } = require("../src/app");
const { generateUsers } = require("../scripts/seed");

async function withServer(pool, fn) {
  const server = createApp(pool).listen(0);
  try {
    await new Promise((r) => server.once("listening", r));
    await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((r) => server.close(r));
  }
}

function fakePool({ fail = false } = {}) {
  return {
    async query(sql) {
      if (fail) throw Object.assign(new Error("connect ECONNREFUSED"), { code: "ECONNREFUSED" });
      if (/count\(\*\)/i.test(sql)) return [[{ total: 100 }]];
      const rows = generateUsers(100);
      const byKey = {};
      return [rows.map((r) => ({
        userId: r[0], username: r[1], fullName: r[2], email: r[3],
        avatar: r[5], phone: r[6], birthdate: r[7], registeredAt: new Date(),
      }))];
    },
    async end() {},
  };
}

test("GET / returns 200 with the user count from DB", async () => {
  await withServer(fakePool(), async (base) => {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    assert.match(await res.text(), />\s*100\s*</);
  });
});

test("GET /user returns 200 and renders ~100 user cards", async () => {
  await withServer(fakePool(), async (base) => {
    const res = await fetch(`${base}/user`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.equal((html.match(/user-card/g) || []).length, 100);
  });
});

test("GET /user returns 500 (does not hang) when DB is down", async () => {
  await withServer(fakePool({ fail: true }), async (base) => {
    const res = await fetch(`${base}/user`, { signal: AbortSignal.timeout(5000) });
    assert.equal(res.status, 500);
  });
});

test("unknown routes return 404", async () => {
  await withServer(fakePool(), async (base) => {
    const res = await fetch(`${base}/no-such-page`);
    assert.equal(res.status, 404);
  });
});
