const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const path = require("path");

try {
  process.loadEnvFile(path.join(__dirname, "..", ".env"));
} catch {}

const MONGO_URL =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/explorarLust";

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  // Seed data has image as { filename, url }, but the Listing schema
  // expects image as a String URL - so flatten it here.
  const listings = initData.data.map((listing) => ({
    ...listing,
    image: listing.image.url,
  }));
  await Listing.insertMany(listings);
  console.log("data was initialized");
};

main()
  .then(async () => {
    console.log("connected to DB");
    await initDB();
    await mongoose.connection.close();
  })
  .catch((err) => {
    console.log(err);
  });
