// test/editUsername.test.js — POST /user/:userId/username (fake pool, no DB)
const test = require("node:test");
const assert = require("node:assert/strict");

const { createApp } = require("../src/app");

function recordingPool(affectedRows = 1, exists = true) {
  const calls = [];
  return {
    calls,
    async query(sql, params) {
      calls.push({ sql, params });
      if (/count\(\*\)/i.test(sql)) return [[{ total: 1 }]];
      if (/update/i.test(sql)) return [{ affectedRows }];
      if (/select userid/i.test(sql)) return [exists ? [{ userId: params[0] }] : []];
      return [[]];
    },
    async end() {},
  };
}

async function withServer(pool, fn) {
  const server = createApp(pool).listen(0);
  try {
    await new Promise((r) => server.once("listening", r));
    await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((r) => server.close(r));
  }
}

function postUsername(base, userId, username) {
  return fetch(`${base}/user/${userId}/username`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username }),
    redirect: "manual",
  });
}

test("POST updates username (trim karke) and redirects 303 to /user", async () => {
  const pool = recordingPool(1);
  await withServer(pool, async (base) => {
    const res = await postUsername(base, "user-1", "  newname  ");
    assert.equal(res.status, 303);
    assert.equal(res.headers.get("location"), "/user");

    const update = pool.calls.find((c) => /update/i.test(c.sql));
    assert.ok(update, "UPDATE query nahi chala");
    assert.match(update.sql, /UPDATE user SET username = \? WHERE userId = \?/);
    assert.deepEqual(update.params, ["newname", "user-1"]); // trim confirm
  });
});

test("POST empty username returns 400 and does not UPDATE", async () => {
  const pool = recordingPool(1);
  await withServer(pool, async (base) => {
    const res = await postUsername(base, "user-1", "   ");
    assert.equal(res.status, 400);
    assert.equal(pool.calls.filter((c) => /update/i.test(c.sql)).length, 0);
  });
});

test("POST too-long username (>50) returns 400 and does not UPDATE", async () => {
  const pool = recordingPool(1);
  await withServer(pool, async (base) => {
    const res = await postUsername(base, "user-1", "x".repeat(51));
    assert.equal(res.status, 400);
    assert.equal(pool.calls.filter((c) => /update/i.test(c.sql)).length, 0);
  });
});

test("POST same username (no change, affectedRows 0 but user exists) redirects 303, not 404", async () => {
  const pool = recordingPool(0, true);
  await withServer(pool, async (base) => {
    const res = await postUsername(base, "user-1", "same_name");
    assert.equal(res.status, 303);
    assert.equal(res.headers.get("location"), "/user");
  });
});

test("POST unknown user (affectedRows 0, no SELECT row) returns 404", async () => {
  const pool = recordingPool(0, false);
  await withServer(pool, async (base) => {
    const res = await postUsername(base, "no-such-id", "newname");
    assert.equal(res.status, 404);
  });
});
