const fs = require("fs");
const mysql = require("mysql2/promise");

(async () => {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "YOUR_PASSWORD",
      multipleStatements: true // Required for multiple SQL statements
    });

    const sql = fs.readFileSync("./schema.sql", "utf8");
    await connection.query(sql);
    console.log("✅ Database and table created successfully!");
    await connection.end();
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();
