# Phase 07 — Node with SQL

Express + MySQL learning project: home page par total users count, `/user` par saare
users (search + edit username ke saath). Fake users Faker se seed hote hain.

## Project structure

```
Phase 07 Node with SQL/
├── src/                  # server ka saara runtime code
│   ├── index.js          # entry point — pool banao, DB ping karo, listen karo
│   ├── app.js            # Express app factory (views, static, 404, error handler)
│   ├── config/
│   │   └── db.js         # shared MySQL config + connection pool
│   └── routes/
│       └── users.js      # GET /, GET /user, POST /user/:userId/username
├── scripts/              # ek-baar chalane wale CLI scripts (server start par nahi chalte)
│   ├── init-db.js        # db/schema.sql run karke database + table banata hai
│   ├── seed.js           # ~100 fake users insert karta hai (Faker)
│   └── check-db.js       # tables + users ki jhalak dikhata hai (debugging)
├── db/
│   └── schema.sql        # database + "user" table ki definition
├── views/                # EJS templates (home.ejs, showUsers.ejs)
├── public/
│   └── css/style.css     # static assets
├── test/                 # node:test tests (fake pool ke saath — MySQL ki zaroorat nahi)
├── .env.example          # copy karke .env banao
├── package.json
└── README.md
```

Rule-of-thumb: `src/` = jo server runtime par chalega. `scripts/` = terminal se
manually chalane wale one-off kaam (init, seed, check). `db/` = SQL schema.
Templates aur static files root par hi rehte hain kyunki Express unhe yahin se serve karta hai.

## Setup (pehli baar)

```powershell
Copy-Item .env.example .env   # phir .env me DB_PASSWORD me apna MySQL password daalo
npm install
```

## Project commands (npm)

Saare commands project root se chalao (`.env` wahi se load hota hai).

1. Database + table banana (`db/schema.sql` se): `npm run init-db`
2. Fake users insert karna (100 users; purane clear ho jate hain): `npm run seed`
3. Server chalana (phir http://localhost:8080/ aur http://localhost:8080/user kholo): `npm start`
4. DB check karna (tables + total users + sample rows): `npm run check-db`
5. Tests chalana (bina MySQL ke, fake pool ke saath): `npm test`

## MySQL CLI se DB verify karna

1. Verify karo ki DB aur table ban gaya hai ya nahi:

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p -e "USE mysql2; SHOW TABLES; DESCRIBE user;"
```

2. Agar source command hi use karni hai (MySQL ke andar):

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
```

3. Ab mysql ko bina full path ke chalane ke liye (same PowerShell session ke liye):

```powershell
$env:Path += ";C:\Program Files\MySQL\MySQL Server 8.0\bin"
```
