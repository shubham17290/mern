# Phase 10 — Backend 6: Express Middlewares

All concepts from **49. Backend 6 (Middlewares)** are implemented in **`app.js`**
(port 8080, Express 5 already installed).

> **Port note:** 8080 is the default, but on this machine it is used by
> EnterpriseDB `httpd.exe`. If you see `Port 8080 is already in use`, stop that
> service or start on another port: `PORT=3000 npm start` (then swap 8080 → 3000
> in the URLs below).

## Run it

```bash
npm start        # node app.js  -> http://localhost:8080
npm run dev      # auto-restarts when you save app.js
```

## Concepts covered in `app.js` (in video order)

| # | Video topic | Where in `app.js` | Key idea |
|---|-------------|-------------------|----------|
| 1 | What are Middlewares? | Section 1 (comments) | Function `(req,res,next)` between request & response |
| 2 | Our 1st Middleware | Section 2 | `app.use(...)` runs for every request; your old code sent a response without `next()`, blocking all routes (kept as a comment so you can see it) |
| 3 | Using `next()` | Section 2–3 | `next()` continues, `res.send()` stops, `next(err)` jumps to error handler, doing neither hangs the request |
| 4 | Creating Utility Middleware | Section 4 | Reusable helpers: `logger`, `addRequestTime` (attaches `req.requestTime`), `validateId` |
| 5 | Exploring `app.use()` | Section 5 | Global `app.use(fn)`, path-specific `app.use("/random", fn)`, mounted `app.use("/api", checkToken)`, and multiple in one call: `app.use(tagRequest, logTag)` |
| 6 | API Token as Query String | Section 6 | `checkToken` allows only `?token=giveAccess`, else 401 |
| 7 | Passing Multiple Middlewares | Section 7 | `app.get("/admin", checkToken, checkAdmin, handler)` — runs left → right |
| 8 | Error Handling (Express Default) | Section 8 | `throw` or `next(err)` (incl. async) → 4-parameter `(err, req, res, next)` handlers registered last as `app.use(logErrors, errorHandler)`; `AppError` carries `statusCode`; plus a final 404 `app.use()` |

## Test routes (verified)

```powershell
# Basic routes (now reachable because middleware calls next())
curl.exe http://localhost:8080/
curl.exe http://localhost:8080/random

# Utility middleware: validateId (route-level)
curl.exe http://localhost:8080/user/42      # 200
curl.exe http://localhost:8080/user/abc     # 400 id must be a positive number

# Multiple middlewares in ONE app.use(fn1, fn2)
curl.exe http://localhost:8080/multi        # 200, returns tag + requestTime

# API token as query string (mounted at /api)
curl.exe "http://localhost:8080/api"                    # 401 Access Denied
curl.exe "http://localhost:8080/api?token=giveAccess"   # 200 secret data
curl.exe "http://localhost:8080/api/5?token=giveAccess" # 200

# Multiple middlewares: token + admin header
curl.exe "http://localhost:8080/admin?token=giveAccess"                                  # 403
curl.exe -H "x-role: admin" "http://localhost:8080/admin?token=giveAccess"               # 200

# Error handling (custom 4-parameter error middleware: logErrors -> errorHandler)
curl.exe http://localhost:8080/error             # 500 - thrown error
curl.exe http://localhost:8080/next-error        # 500 - next(err)
curl.exe http://localhost:8080/forbidden         # 403 - AppError with statusCode
curl.exe http://localhost:8080/async-error       # 500 - thrown inside async route (Express 5)
curl.exe http://localhost:8080/middleware-error  # 400 - next(err) from a middleware, route skipped

# 404 handler
curl.exe http://localhost:8080/does-not-exist   # 404
```

In PowerShell you can also use `Invoke-RestMethod http://localhost:8080/`.

Watch the terminal: the logger utility prints `[time] METHOD /path` for every
request, and `/random` requests also print the path-specific middleware line.
