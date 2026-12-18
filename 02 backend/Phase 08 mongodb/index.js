const mongoose = require("mongoose");
const { formatError, handleError } = require("./errorHandler");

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
    },
    // --- schema types demo fields (optional, with defaults) ---
    role: {
      type: String,
      enum: {
        values: ["user", "admin"],
        message: "Role must be either 'user' or 'admin'"
      },
      default: "user"
    },
    isActive: {
      type: Boolean,
      default: true
    },
    tags: {
      type: [String],
      default: []
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    address: {
      city: String,
      country: String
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

/* ---------------------------- Schema validation ---------------------------- */
// Runs doc.validate() WITHOUT saving, so invalid demos never reach the DB.
// ValidationError.errors maps each failing path -> its error message.
async function tryValidate(label, doc) {
  console.log(`\n--- ${label} ---`);
  try {
    await doc.validate();
    console.log("Passed validation:", {
      name: doc.name,
      email: doc.email,
      age: doc.age,
    });
  } catch (err) {
    console.log("Validation failed:");
    console.log(formatError(err));
  }
}

async function runValidationDemos() {
  // 1. required — saare required fields missing
  await tryValidate("required fields missing", new User({}));

  // 2. email format — match validator
  await tryValidate(
    "invalid email format",
    new User({ name: "BadEmail", email: "not-an-email", age: 25 })
  );

  // 3. age limits — min (0) and max (120)
  await tryValidate(
    "age below minimum",
    new User({ name: "Negative", email: "neg@example.com", age: -5 })
  );
  await tryValidate(
    "age above maximum",
    new User({ name: "Oldman", email: "old@example.com", age: 150 })
  );

  // 4. name minlength (2)
  await tryValidate(
    "name too short",
    new User({ name: "A", email: "a@example.com", age: 20 })
  );

  // 5. setters transform before validation — trim + lowercase (doc not saved)
  await tryValidate(
    "messy input gets cleaned by setters",
    new User({ name: "  Messy  ", email: "  MESSY@EXAMPLE.COM ", age: 25 })
  );

  // 6. unique is NOT a validator — validate() passes, DB rejects with E11000
  console.log("\n--- duplicate email (unique index, E11000) ---");
  try {
    await User.create({
      name: "Tony Clone",
      email: "tony@gmail.com", // already in DB
      age: 51,
    });
    console.log("Unexpectedly saved!");
  } catch (err) {
    console.log(formatError(err));
  }
}

/* ------------------------------- Schema types ------------------------------ */
async function runSchemaTypeDemos() {
  // 1. Inspect the schema itself — every path and its type
  console.log("\n--- schema paths and their types ---");
  console.table(
    Object.entries(User.schema.paths).map(([path, schemaType]) => ({
      path,
      type: schemaType.instance,
    }))
  );

  // 2. Defaults — fields fill themselves when not provided (validate only, not saved)
  console.log("\n--- defaults applied automatically ---");
  const defaultUser = new User({
    name: "Defaulty",
    email: "defaulty@example.com",
    age: 30,
  });
  await defaultUser.validate();
  console.log({
    role: defaultUser.role,
    isActive: defaultUser.isActive,
    tags: defaultUser.tags,
    joinedAt: defaultUser.joinedAt,
  });

  // 3. Casting — wrong-typed input is converted to the schema type
  //    (saved as a temp user, then deleted for cleanup)
  console.log("\n--- type casting on save ---");
  const castedUser = await User.create({
    name: "CastDemo",
    email: "castdemo@example.com",
    age: "25", // string -> Number
    isActive: "false", // string -> Boolean
    tags: "mongodb", // single value -> [String]
    joinedAt: "2024-01-01", // string -> Date
    address: { city: "Delhi", country: "India" },
    role: "admin",
  });
  console.log({
    age: `${castedUser.age} (${typeof castedUser.age})`,
    isActive: `${castedUser.isActive} (${typeof castedUser.isActive})`,
    tags: castedUser.tags,
    joinedAt: `${castedUser.joinedAt} (isDate: ${castedUser.joinedAt instanceof Date})`,
    address: castedUser.address,
    role: castedUser.role,
  });
  await User.deleteOne({ email: "castdemo@example.com" });

  // 4. Enum — values outside the allowed list are rejected
  console.log("\n--- enum rejects invalid role ---");
  try {
    await new User({
      name: "BadRole",
      email: "badrole@example.com",
      age: 30,
      role: "superadmin",
    }).validate();
    console.log("Unexpectedly passed!");
  } catch (err) {
    console.log(formatError(err));
  }
}

/* ------------------------- Validation in updates --------------------------- */
// IMPORTANT GOTCHA: update operations do NOT run schema validators by
// default. Pass { runValidators: true } to enforce them on updates.
async function runUpdateValidationDemos() {
  const tempEmail = "updateval@example.com";
  await User.deleteOne({ email: tempEmail }); // clean slate if a past run crashed
  await User.create({ name: "UpdateVal", email: tempEmail, age: 30 });

  // 1. WITHOUT runValidators — invalid age (200 > max 120) slips into the DB
  console.log("\n--- updateOne WITHOUT runValidators (age: 200) ---");
  const bypassResult = await User.updateOne({ email: tempEmail }, { age: 200 });
  console.log(bypassResult);
  let tempUser = await User.findOne({ email: tempEmail }).lean();
  console.log("Age in DB (validation bypassed!):", tempUser.age);

  // 2. WITH runValidators — same kind of invalid update is rejected
  console.log("\n--- updateOne WITH runValidators (age: 300) ---");
  try {
    await User.updateOne(
      { email: tempEmail },
      { age: 300 },
      { runValidators: true }
    );
    console.log("Unexpectedly passed!");
  } catch (err) {
    console.log(formatError(err));
  }
  tempUser = await User.findOne({ email: tempEmail }).lean();
  console.log("Age in DB (unchanged):", tempUser.age);

  // 3. Enum is also skipped without validators — enforced with runValidators
  console.log("\n--- updateOne WITH runValidators (invalid role) ---");
  try {
    await User.updateOne(
      { email: tempEmail },
      { role: "superadmin" },
      { runValidators: true }
    );
    console.log("Unexpectedly passed!");
  } catch (err) {
    console.log(formatError(err));
  }

  // 4. findOneAndUpdate also supports runValidators (valid update goes through)
  console.log("\n--- findOneAndUpdate WITH runValidators (valid fix) ---");
  const fixedUser = await User.findOneAndUpdate(
    { email: tempEmail },
    { age: 30, role: "user" },
    { runValidators: true, returnDocument: "after" }
  ).lean();
  console.log("After valid update -> age:", fixedUser.age, "| role:", fixedUser.role);

  await User.deleteOne({ email: tempEmail }); // cleanup demo user
}

/* ------------------------------ Error handling ----------------------------- */
// All errors below go through formatError(), which turns technical
// Mongoose/Mongo messages into short custom messages defined in errorHandler.js.
async function runErrorHandlingDemos() {
  // 1. CastError — findById with a malformed id
  console.log("\n--- findById with invalid id (CastError) ---");
  try {
    await User.findById("not-a-valid-id");
    console.log("Unexpectedly passed!");
  } catch (err) {
    console.log(formatError(err));
  }

  // 2. CastError inside validation — age given as text instead of a number
  console.log("\n--- age as text (CastError) ---");
  try {
    await new User({
      name: "CastBad",
      email: "castbad@example.com",
      age: "abc",
    }).validate();
    console.log("Unexpectedly passed!");
  } catch (err) {
    console.log(formatError(err));
  }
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
  await runValidationDemos();
  await runSchemaTypeDemos();
  await runUpdateValidationDemos();
  await runErrorHandlingDemos();
}

/* --------------------------------- Bootstrap ------------------------------- */
main()
  .catch((err) => {
    handleError(err, "Failed to run:");
    process.exitCode = 1;
  })
  .finally(disconnectDB);
