# Quora Basic REST — Phase 06

Ek chhota sa Quora-jaisa posts app: Express + EJS, REST CRUD, abhi data
memory (in-memory array) mein hai — database is phase ke baad aayega.

## Run kaise karein

```bash
npm install   # pehli baar hi
npm start     # http://localhost:8080 (port PORT env se badal sakte ho)
npm run dev   # --watch ke saath, file badalte hi server restart
```

## Project structure

```
.
├── src/
│   ├── server.js            # entry point — sirf server start karta hai
│   ├── app.js               # Express setup (middleware, views, static)
│   ├── routes/
│   │   └── posts.routes.js  # /posts ke saare routes
│   └── data/
│       └── posts.js         # in-memory store (seed data + CRUD functions)
├── views/
│   ├── partials/            # head, header (toggle+navbar), theme-toggle — shared tukde
│   └── posts/               # index (feed), show, new, edit
├── public/
│   ├── css/style.css
│   └── js/theme.js          # light/dark/system theme toggler
└── package.json
```

Pehle sab kuch ek hi `index.js` mein tha. Ab har file ka kaam ek hai:
setup `app.js` mein, routes `posts.routes.js` mein, data `data/posts.js` mein.
Database phase mein sirf `data/posts.js` badlega, routes same rahenge.

## REST routes

| Method | Route             | Kaam                     |
| ------ | ----------------- | ------------------------ |
| GET    | `/`               | `/posts` par redirect    |
| GET    | `/posts`          | saare posts (feed)       |
| GET    | `/posts/new`      | naya post ka form        |
| POST   | `/posts`          | naya post banao          |
| GET    | `/posts/:id`      | ek post detail mein      |
| GET    | `/posts/:id/edit` | edit form                |
| PATCH  | `/posts/:id`      | post update karo         |
| DELETE | `/posts/:id`      | post delete karo         |

## Ek important baat: PATCH / DELETE forms se kaise?

HTML form sirf GET aur POST bhej sakta hai — PATCH/DELETE nahi.
Is problem ko `method-override` package hal karta hai:

- Form `POST /posts/:id?_method=PATCH` bhejta hai
- `app.use(methodOverride("_method"))` use asli PATCH samajh leta hai
- Phir request `router.patch("/:id")` par jaati hai

## Dhyan dein

- Server restart = saara data reset (seed wapas aa jayega). Ye is phase ke liye theek hai.
- Theme (light/dark/system) browser ki `localStorage` mein save hoti hai.
