// CJS
const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");

// ---------- 1) Random user generator (PEHLE define karo) ----------
const createRandomUser = () => ({
  userId: faker.string.uuid(),
  username: faker.internet.userName
    ? faker.internet.userName() // faker v8
    : faker.internet.username(), // faker v9
  email: faker.internet.email(),
  avatar: faker.image.avatar
    ? faker.image.avatar() // purana
    : faker.image.url(), // v9 fallback
  password: faker.internet.password(),
  birthdate: faker.date.birthdate(),
  registeredAt: faker.date.past()
});

// ---------- 2) 100 users generate karo ----------
const data = [];
for (let i = 1; i <= 100; i++) {
  data.push(createRandomUser()); // push missing tha
}

console.log(`Generated ${data.length} users:`);
console.table(data); // clean table view
// console.log(data);                    // ya raw JSON dekhna ho toh

// ---------- 3) DB + insert logic (tumhara pehle wala) ----------
let connection;
try {
  connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "mysql2",
    password: "YOUR_PASSWORD",
    allowPublicKeyRetrieval: true
  });
} catch (err) {
  console.error("Connection creation failed:", err.message);
  process.exit(1);
}

const desiredRows = [
  {
    id: "123b",
    username: "123_newuserb",
    email: "abc@gmail.comb",
    password: "abcb"
  },
  {
    id: "123c",
    username: "123_newuserc",
    email: "abc@gmail.comc",
    password: "abcc"
  }
];

connection.query("DESCRIBE user", (err, columns) => {
  if (err) {
    console.error("DESCRIBE error:", err.message);
    connection.end();
    return;
  }

  console.table(columns);
  const existingCols = new Set(columns.map((c) => c.Field));
  const wantedCols = ["id", "username", "email", "password"];
  const useCols = wantedCols.filter((c) => existingCols.has(c));

  if (useCols.length === 0) {
    console.error("None of id/username/email/password exist in `user`.");
    connection.end();
    return;
  }

  console.log("Using columns:", useCols);
  const values = desiredRows.map((row) => useCols.map((c) => row[c]));
  const q = `INSERT INTO user (${useCols.join(", ")}) VALUES ?`;

  connection.query(q, [values], (insertErr, result) => {
    if (insertErr) {
      console.error("Insert error:", insertErr.message);
      connection.end();
      return;
    }
    console.log("Inserted successfully:", result);
    connection.end();
  });
});
