const mongoose = require("mongoose");

/* ---------------------------------- Config --------------------------------- */
// Connection string comes from the environment in real projects;
// the localhost fallback keeps this learning script runnable as-is.
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/test";

/* ---------------------------------- Schema --------------------------------- */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name must be at most 50 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"]
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [0, "Age cannot be negative"],
      max: [120, "Age seems unrealistic"]
    }
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

/* ---------------------------------- Model ---------------------------------- */
const User = mongoose.model("User", userSchema);

/* -------------------------------- Seed data -------------------------------- */
const SEED_USERS = [
  { name: "Tony", email: "tony@gmail.com", age: 50 },
  { name: "Peter", email: "peter@gmail.com", age: 30 },
  { name: "Bruce", email: "bruce@gmail.com", age: 48 }
];

/* ------------------------------- DB helpers -------------------------------- */
async function connectDB() {
  await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("Connected to MongoDB");
}

async function disconnectDB() {
  await mongoose.disconnect();
  console.log("Disconnected from MongoDB");
}

/* ------------------------------ Business logic ----------------------------- */
// Inserts only the users that don't already exist (matched by email),
// so the script is safe to run multiple times.
async function insertNewUsers(users) {
  const existing = await User.find(
    { email: { $in: users.map((user) => user.email) } },
    "email"
  ).lean();

  const existingEmails = new Set(existing.map((user) => user.email));
  const newUsers = users.filter((user) => !existingEmails.has(user.email));

  if (newUsers.length === 0) {
    console.log("No new users to insert — all seed users already exist.");
    return [];
  }

  return User.insertMany(newUsers);
}

async function main() {
  await connectDB();
  await User.init(); // make sure indexes (unique email) are ready

  const insertedUsers = await insertNewUsers(SEED_USERS);
  if (insertedUsers.length > 0) {
    console.log(`Inserted ${insertedUsers.length} user(s):`, insertedUsers);
  }
}

/* --------------------------------- Bootstrap ------------------------------- */
main()
  .catch((err) => {
    console.error("Failed to run:", err);
    process.exitCode = 1;
  })
  .finally(disconnectDB);
