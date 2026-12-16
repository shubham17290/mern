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

/* --------------------------------- Queries --------------------------------- */
// find operations — .lean() returns plain JS objects (faster for reads)
async function runFindQueries() {
  // 1. find({}) — all documents
  console.log("\n--- find({}) : all users ---");
  const allUsers = await User.find({}).select("name email age").lean();
  console.log(allUsers);

  // 2. findOne({ ... }) — first document matching the condition
  console.log("\n--- findOne({ email }) : one user by email ---");
  const userByEmail = await User.findOne({ email: "tony@gmail.com" }).lean();
  console.log(userByEmail);

  // 3. findById(id) — document by its _id
  //    (accepts an ObjectId or its string form — here we use the string form)
  console.log("\n--- findById(id) : one user by _id ---");
  const tonyId = userByEmail._id.toString();
  console.log("Searching for _id:", tonyId);
  const userById = await User.findById(tonyId).lean();
  console.log(userById);

  //    Valid-format id that doesn't exist in DB -> returns null (no error)
  const notFoundUser = await User.findById(
    new mongoose.Types.ObjectId()
  ).lean();
  console.log("Non-existent id result:", notFoundUser);

  // 4. find with a filter — age greater than 30
  console.log("\n--- find({ age: { $gt: 30 } }) : filtered users ---");
  const usersAbove30 = await User.find({ age: { $gt: 30 } })
    .select("name email age")
    .lean();
  console.log(usersAbove30);

  // 5. find by name — exact match (case-sensitive: "Adam" !== "adam")
  console.log("\n--- findOne({ name }) : one user by name ---");
  const userByName = await User.findOne({ name: "Tony" }).lean();
  console.log(userByName);

  // find({ name }) returns an array of all matching documents
  console.log("\n--- find({ name }) : users by name ---");
  const usersByName = await User.find({ name: "Adam" })
    .select("name email age")
    .lean();
  console.log(usersByName);
}

/* ------------------------------ Update queries ----------------------------- */
async function runUpdateQueries() {
  // 1. updateOne — only the first matching document is updated
  console.log("\n--- updateOne({ email }, { age: 51 }) ---");
  const updateOneResult = await User.updateOne(
    { email: "tony@gmail.com" },
    { age: 51 }
  );
  console.log(updateOneResult);

  // 2. updateMany — every document matching the condition is updated
  console.log("\n--- updateMany({ age: { $gt: 30 } }, { age: 48 }) ---");
  const updateManyResult = await User.updateMany(
    { age: { $gt: 30 } },
    { age: 48 }
  );
  console.log(updateManyResult);

  // 3. findOneAndUpdate — updates and returns the document
  //    ({ returnDocument: "after" } returns the UPDATED doc, default returns the old one)
  console.log(
    "\n--- findOneAndUpdate({ email }, { age: 31 }, { returnDocument: 'after' }) ---"
  );
  const updatedPeter = await User.findOneAndUpdate(
    { email: "peter@gmail.com" },
    { age: 31 },
    { returnDocument: "after" }
  ).lean();
  console.log(updatedPeter);

  // 4. findByIdAndUpdate — update by _id and return the document
  console.log(
    "\n--- findByIdAndUpdate(id, { age: 50 }, { returnDocument: 'after' }) ---"
  );
  const tony = await User.findOne({ email: "tony@gmail.com" }).lean();
  const updatedTony = await User.findByIdAndUpdate(
    tony._id,
    { age: 50 },
    { returnDocument: "after" }
  ).lean();
  console.log(updatedTony);
}

/* ------------------------------ Delete queries ----------------------------- */
// NOTE: demos use temporary users created on the spot, so the real
// seed users are never deleted. Each temp user is removed by its demo.
async function runDeleteQueries() {
  // 1. deleteOne — deletes the first document matching the condition
  console.log("\n--- deleteOne({ email }) ---");
  await User.insertMany([
    { name: "TempOne", email: "temp1@example.com", age: 20 }
  ]);
  const deleteOneResult = await User.deleteOne({ email: "temp1@example.com" });
  console.log(deleteOneResult); // { acknowledged: true, deletedCount: 1 }

  // 2. deleteMany — deletes every document matching the condition
  console.log("\n--- deleteMany({ email: { $in: [...] } }) ---");
  await User.insertMany([
    { name: "TempTwo", email: "temp2@example.com", age: 20 },
    { name: "TempThree", email: "temp3@example.com", age: 20 }
  ]);
  const deleteManyResult = await User.deleteMany({
    email: { $in: ["temp2@example.com", "temp3@example.com"] }
  });
  console.log(deleteManyResult); // { acknowledged: true, deletedCount: 2 }

  // 3. findOneAndDelete — deletes and returns the deleted document
  console.log("\n--- findOneAndDelete({ email }) ---");
  await User.insertMany([
    { name: "TempFour", email: "temp4@example.com", age: 20 }
  ]);
  const deletedByEmail = await User.findOneAndDelete({
    email: "temp4@example.com"
  }).lean();
  console.log("Deleted document:", deletedByEmail);

  // 4. findByIdAndDelete — delete by _id and return the deleted document
  console.log("\n--- findByIdAndDelete(id) ---");
  const [temp5] = await User.insertMany([
    { name: "TempFive", email: "temp5@example.com", age: 20 }
  ]);
  const deletedById = await User.findByIdAndDelete(temp5._id).lean();
  console.log("Deleted document:", deletedById);

  // 5. Verify: all temp users are gone, real users are untouched
  console.log("\n--- after deletions : remaining users ---");
  const remainingUsers = await User.find({}).select("name email age").lean();
  console.log(remainingUsers);
}

async function main() {
  await connectDB();
  await User.init(); // make sure indexes (unique email) are ready

  const insertedUsers = await insertNewUsers(SEED_USERS);
  if (insertedUsers.length > 0) {
    console.log(`Inserted ${insertedUsers.length} user(s):`, insertedUsers);
  }

  await runFindQueries();
  await runUpdateQueries();
  await runDeleteQueries();
}

/* --------------------------------- Bootstrap ------------------------------- */
main()
  .catch((err) => {
    console.error("Failed to run:", err);
    process.exitCode = 1;
  })
  .finally(disconnectDB);
