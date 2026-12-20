# Phase 10 — Express Middleware Notes

The app lives in **`app.js`**. Express 5 is already installed.

## Run it

```bash
npm start        # node app.js  -> http://localhost:8080
npm run dev      # auto-restarts when you save app.js
```

## Your current `app.js`

```js
const express = require("express");
const app = express();

app.use((req, res) => {
  console.log("Hi, I am middleware");
  res.send("middleware finished");
});

app.get("/", (req, res) => {
  res.send("Hi, I am root.");
});

app.get("/random", (req, res) => {
  res.send("this is a random page");
});

app.listen(8080, () => {
  console.log("server listening to port 8080");
});
```

## What is middleware?

A middleware is a function that runs **between** the request arriving and the
response being sent:

```js
(req, res, next) => {
  // do something
  next(); // pass control to the next middleware / route
}
```

Three things to remember:

1. Middleware runs **in the order it is registered**, top to bottom.
2. Call `next()` to continue to the next middleware or route.
3. Send a response (e.g. `res.send(...)`) to end the request. If you do neither
   `next()` nor send a response, the request hangs forever.
4. You can attach your own data to `req` (e.g. `req.requestTime = ...`) and read
   it in later middleware or routes.

## What happens right now

`app.use(...)` is **application-level middleware** — it runs for every request
before any route. Your middleware sends `"middleware finished"` and never calls
`next()`, so the request stops there.

| Request | Response today | Terminal log |
|---------|----------------|--------------|
| `GET /` | `middleware finished` | `Hi, I am middleware` |
| `GET /random` | `middleware finished` | `Hi, I am middleware` |
| `GET /anything` | `middleware finished` | `Hi, I am middleware` |

So `/` ("Hi, I am root.") and `/random` are currently **unreachable** — this is
the classic middleware lesson: no `next()` means the chain stops.

## Try it yourself

**1. Let requests reach the routes** — add `next()` to your middleware:

```js
app.use((req, res, next) => {
  console.log("Hi, I am middleware");
  next();
});
```

Now `/` returns `Hi, I am root.`, `/random` returns `this is a random page`,
and unknown URLs return Express's default 404.

**2. Run middleware for one path only** — e.g. only for `/random`:

```js
app.use("/random", (req, res, next) => {
  console.log("Random page middleware");
  next();
});
```

**3. Route-level middleware** — pass it directly to a route:

```js
function checkAuth(req, res, next) {
  const ok = req.headers["x-auth"] === "yes";
  if (!ok) return res.status(401).send("Unauthorized");
  next();
}

app.get("/random", checkAuth, (req, res) => {
  res.send("this is a random page");
});
```

**4. Built-in middleware** — parse JSON bodies and serve static files:

```js
app.use(express.json());                  // fills req.body for JSON requests
app.use(express.static("public"));        // serves files from the public folder
```

**5. Error-handling middleware** — must have 4 parameters:

```js
app.get("/boom", async (req, res) => {
  throw new Error("Something broke");
});

// Put this LAST, after all routes.
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).send("Internal Server Error");
});
```

**6. Router-level middleware** — group routes with `express.Router()`:

```js
const books = express.Router();

books.use((req, res, next) => {
  console.log("Books router middleware");
  next();
});

books.get("/", (req, res) => res.send("All books"));
app.use("/books", books); // GET /books
```

## Quick test (PowerShell)

```powershell
Invoke-RestMethod http://localhost:8080/
Invoke-RestMethod http://localhost:8080/random
```

Watch the terminal — every request also logs `Hi, I am middleware`.
