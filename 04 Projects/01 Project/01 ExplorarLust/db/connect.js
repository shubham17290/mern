const mongoose = require("mongoose");

// Single place for the MongoDB connection (used by backend/app.js and db/init).
async function connectDB() {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/explorarLust"
  );
}

module.exports = connectDB;
