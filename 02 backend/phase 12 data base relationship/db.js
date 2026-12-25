const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/relationDemo";

async function connectDB() {
  await mongoose.connect(MONGODB_URI);
  console.log("connection successfully formed");
}

module.exports = { connectDB, MONGODB_URI };
