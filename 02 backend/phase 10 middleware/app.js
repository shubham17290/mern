// ============================================================
// 49. Backend 6 (Middlewares) - All Concepts in One File
// Run: npm start  ->  http://localhost:8080  (PORT env var can override)
// ============================================================

const express = require("express");
const app = express();

// ============================================================
// 1. What are Middlewares? (07:44)
// ============================================================
// Middleware is a function that runs BETWEEN the request coming in
// and the response going out. It has access to req, res and next:
//
//   (req, res, next) => { ... }
//
// - req  : request data - you can also attach your own data, e.g. req.user
// - res  : response - use it to send data back and STOP the chain
// - next : call it to pass control to the NEXT middleware / route
//
// Middleware runs in the ORDER it is written.
// If middleware neither calls next() nor sends a response, request hangs.

// ============================================================
// 2. Our 1st Middleware (06:45)
// ============================================================
// app.use() registers APPLICATION-LEVEL middleware.
// It runs for EVERY request, before any route.
//
// ---- Your original code (kept for learning) ----
// app.use((req, res) => {
//   console.log("Hi, I am middleware");
//   res.send("middleware finished");   // sends response, never calls next()
// });                                   // -> so / and /random never run!
//
// That is the first lesson: a middleware that sends a response
// BLOCKS everything below it. To let routes run, it must call next().

// The FIXED version of that 1st middleware is the `logger` utility in
// Section 4 below: it logs "Hi, I am middleware" AND calls next(), so
// requests continue on to the routes instead of stopping.

// ============================================================
// 3. Using next() (08:12)
// ============================================================
// next() simply moves control forward.
// - Call next()            -> next middleware or route runs
// - Call next("route")     -> skips to next matching route (route middleware only)
// - Call next(error)       -> skips everything, goes to ERROR middleware (see section 8)
// - Send res.send/json()   -> chain stops here, response is sent
// - Do none of the above   -> request hangs forever!
//
// You can pass data forward by attaching it to req (see section 4).

// ============================================================
// 4. Creating Utility Middleware (08:07)
// ============================================================
// A UTILITY middleware is a reusable helper function used as middleware:
// e.g. a logger, a timestamp adder, request-time, etc.
// Define it once, use it everywhere you need it.

// Utility 1: logger - our fixed 1st middleware (Section 2).
// Logs ONE line per request, then calls next() so routes still run.
const logger = (req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`Hi, I am middleware -> [${time}] ${req.method} ${req.originalUrl}`);
  next();
};

// Utility 2: add request time to req, so any route can read req.requestTime
const addRequestTime = (req, res, next) => {
  req.requestTime = new Date().toLocaleTimeString();
  next();
};

// Utility 3: only allow positive numeric IDs (route-level use, e.g. /user/:id)
// It attaches the cleaned value as req.id and calls next() if valid.
const validateId = (req, res, next) => {
  // Strict check: digits only. Rejects "abc", "1.5", "1e3", "0x10", "-3", "".
  if (!/^\d+$/.test(req.params.id)) {
    // Send response + do NOT call next() -> route handler never runs
    return res.status(400).json({ error: "id must be a positive number" });
  }

  const id = Number(req.params.id);
  if (id <= 0) {
    return res.status(400).json({ error: "id must be a positive number" });
  }

  req.id = id;
  next();
};

// Use the utilities globally (order matters: logger first, then addRequestTime)
app.use(logger);
app.use(addRequestTime);

// ============================================================
// 5. Exploring app.use() (05:46)
// ============================================================
// app.use() has many forms:
//
//   app.use(fn)            -> runs for ALL paths, ALL methods
//   app.use("/path", fn)   -> runs only for /path and /path/*
//   app.use(fn1, fn2, fn3) -> runs them in order
//   app.use("/api", router)-> mounts a Router (mini-app) at /api
//
// Path-specific middleware example: runs only for /random*
app.use("/random", (req, res, next) => {
  console.log("  -> /random specific middleware running");
  next();
});

// ---- Multiple middlewares in ONE app.use() call ----
// This:
//   app.use(fn1, fn2, fn3)
// is exactly the same as:
//   app.use(fn1);
//   app.use(fn2);
//   app.use(fn3);
// They run left -> right for every request, and each one must call
// next() (or send a response) or the chain stops there.
const tagRequest = (req, res, next) => {
  req.tag = "phase-10"; // attach data for the middlewares / routes after it
  next();
};

const logTag = (req, res, next) => {
  // runs AFTER tagRequest, so req.tag is already set
  console.log(`  -> tag = ${req.tag} (${req.method} ${req.originalUrl})`);
  next();
};

app.use(tagRequest, logTag);

// Prove it: both middlewares above ran before this route.
app.get("/multi", (req, res) => {
  res.json({
    message: "Multiple middlewares in one app.use() ran before me!",
    tag: req.tag,
    requestTime: req.requestTime
  });
});

// ============================================================
// 6. API Token as Query String (04:31)
// ============================================================
// Slide: "Let's create a middleware for an api that checks if the
//         access token was passed in the query string or not."
//
//   /api?token=giveAccess  --(req.query.token)-->  checkToken
//                                                        |
//                                    token ok -> next()  |  token wrong/missing
//                                                        v
//                                                  res => data   (401 Access Denied)
//
// So the /api route only sends its data when the token is correct.
// This is a beginner auth example - in real apps use headers/cookies/JWT.

// One definition of the token check, used in two places:
//   1) mounted on /api here:  app.use("/api", checkToken)
//   2) reused on /admin in Section 7: app.get("/admin", checkToken, ...)
//
// Mounting it on /api is exactly equivalent to writing the middleware
// inline, i.e. this longer form does the same job:
//   app.use("/api", (req, res, next) => { ...same body... });
const ACCESS_TOKEN = "giveAccess";

const checkToken = (req, res, next) => {
  const { token } = req.query;

  if (token === ACCESS_TOKEN) {
    return next(); // valid token -> pass to the route (res => data)
  }

  // Invalid / missing token -> stop here, don't call next()
  return res.status(401).json({
    error: `Access Denied! Add ?token=${ACCESS_TOKEN} in the URL`
  });
};

// Mounted middleware: runs before every /api route below.
app.use("/api", checkToken);

app.get("/api", (req, res) => {
  res.json({
    message: "Secret API data revealed!",
    requestTime: req.requestTime,
    routes: ["GET /api", "GET /api/:id"]
  });
});

app.get("/api/:id", validateId, (req, res) => {
  res.json({ message: `Data for id ${req.id}`, requestTime: req.requestTime });
});

// ============================================================
// 7. Passing Multiple Middlewares (01:17)
// ============================================================
// One route can have MANY middlewares, separated by commas.
// They run left -> right. Any one of them can block by not calling next().

const checkAdmin = (req, res, next) => {
  // Demo only: admin if header x-role: admin is sent
  if (req.headers["x-role"] === "admin") {
    return next();
  }
  return res
    .status(403)
    .json({ error: "Admin access only (send x-role: admin)" });
};

// /admin needs BOTH middlewares: token (query) AND admin (header)
app.get("/admin", checkToken, checkAdmin, (req, res) => {
  res.json({ message: "Welcome Admin!", secret: 42 });
});

// Route-level utility middleware example (validateId only for this route)
app.get("/user/:id", validateId, (req, res) => {
  res.json({
    message: `User profile for ${req.id}`,
    requestTime: req.requestTime
  });
});

// ============================================================
// 8. Error Handling - Custom Error Middleware (07:54)
// ============================================================
// Two ways errors reach the error middleware:
//   a) throw an error in a route (Express 5 catches async errors too)
//   b) call next(err) yourself
//
// The error middleware is recognised by having EXACTLY 4 parameters:
//   (err, req, res, next)
// It must be registered LAST, after all routes.

// Custom error: carries its own HTTP status code so the error handler
// can answer 400 / 403 / 500 etc. instead of always 500.
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}

app.get("/error", (req, res) => {
  throw new Error("Something broke in /error!");
});

app.get("/next-error", (req, res, next) => {
  next(new Error("Error passed with next() from /next-error"));
});

// Error with a custom status -> handler sends 403, not 500
app.get("/forbidden", (req, res, next) => {
  next(new AppError("You are not allowed to see this page", 403));
});

// Async route: a thrown error / rejected promise is caught by Express 5
// automatically and forwarded to the error middleware (no try/catch needed)
app.get("/async-error", async (req, res) => {
  await Promise.resolve(); // pretend we awaited a DB call
  throw new AppError("Something failed inside an async route", 500);
});

// A middleware that fails BEFORE the route handler: calling next(err)
// skips the rest of the normal middleware/route chain and jumps straight
// to the error middleware, so the route handler below never runs.
const failMiddleware = (req, res, next) => {
  next(new AppError("Failed inside a middleware", 400));
};

app.get("/middleware-error", failMiddleware, (req, res) => {
  res.send("This line never runs - failMiddleware called next(err)");
});

// ---- Normal routes (same as your first app.js) ----
app.get("/", (req, res) => {
  res.send("Hi, I am root.");
});

app.get("/random", (req, res) => {
  res.send("this is a random page");
});

// ============================================================
// 9. 404 Handler - catch-all for unmatched routes
// ============================================================
// Place this AFTER all routes and BEFORE the error handler.
//
// app.use() with no path = runs for EVERY HTTP method (GET, POST, PUT...)
// and EVERY URL that no route/middleware above handled.
// That is why it belongs at the END of the file ("jab kuch match na kare").
//
// Note: In Express 5, app.all("*") is invalid path syntax and throws,
// so app.use() is the correct way to write a catch-all.
app.use((req, res) => {
  res.status(404).json({
    status: 404,
    error: "Not Found",
    message: `No route matches ${req.method} ${req.originalUrl}`,
    hint: "Try /, /random, /multi, /api?token=giveAccess, /admin?token=giveAccess, /user/42, /error, /forbidden, /async-error, /middleware-error",
  });
});

// Want a simple HTML 404 page instead of JSON? Use this instead:
//   app.use((req, res) => {
//     res.status(404).send("<h1>404 - Page Not Found</h1>");
//   });

// ---- Error-handling middleware: 4 parameters, registered LAST ----
// Error middleware ALSO runs left -> right, and you can chain several of
// them in ONE app.use() call, just like normal middleware (Section 5).
// Express only treats a function as error middleware when it has EXACTLY
// 4 parameters: (err, req, res, next).

// Error middleware 1: log the error, then forward it with next(err)
const logErrors = (err, req, res, next) => {
  console.error(`ERROR HANDLER: [${req.method} ${req.originalUrl}] ${err.message}`);
  next(err);
};

// Error middleware 2: send the JSON error response (stops the chain here)
const errorHandler = (err, req, res, next) => {
  // If a response was already sent, we cannot send another one;
  // hand the error to Express's default handler instead.
  if (res.headersSent) {
    return next(err);
  }

  // Only trust a status code in the valid HTTP range 400-599.
  const status =
    Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode <= 599
      ? err.statusCode
      : 500;

  res.status(status).json({
    error: status < 500 ? "Request Error" : "Internal Server Error",
    message: err.message
  });
};

// Both error middlewares in one app.use() call, registered after all routes
app.use(logErrors, errorHandler);

// Port 8080 by default. Override with PORT=3000 npm start.
// NOTE: on this machine 8080 is used by EnterpriseDB httpd (httpd.exe),
// so the server will print "Port 8080 is already in use" and exit unless
// that service is stopped or you pick another port via PORT.
const PORT = Number(process.env.PORT) || 8080;

const server = app.listen(PORT, () => {
  console.log(`server listening to port ${PORT}`);
});

// Friendly message if the port is busy instead of a raw crash stack trace.
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop that process or run: PORT=3000 npm start`);
  } else {
    console.error(err);
  }
  process.exit(1);
});
