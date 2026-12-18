/**
 * Amazon books — data + Mongoose setup
 * -------------------------------------
 * Run directly to seed the `books` collection:
 *   node books.js
 * Or import just the data (no DB connection is opened):
 *   const books = require("./books");
 *
 * Fields: title, author, genre, price (INR), rating (Amazon rating, 0–5), pages
 */

const mongoose = require("mongoose");
const { handleError } = require("./errorHandler");

/* ---------------------------------- Config --------------------------------- */
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/amazon";

/* ---------------------------------- Schema --------------------------------- */
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      unique: true,
      trim: true,
      minlength: [2, "Book title must be at least 2 characters"],
      maxlength: [150, "Book title must be at most 150 characters"]
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
      minlength: [2, "Author name must be at least 2 characters"],
      maxlength: [80, "Author name must be at most 80 characters"]
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      trim: true,
      minlength: [2, "Genre must be at least 2 characters"],
      maxlength: [40, "Genre must be at most 40 characters"]
    },
    price: {
      type: Number,
      required: [true, "Book price is required"],
      min: [0, "Price cannot be negative"],
      max: [100000, "Price seems too high"]
    },
    rating: {
      type: Number,
      required: [true, "Book rating is required"],
      min: [0, "Rating cannot be below 0"],
      max: [5, "Rating cannot be above 5"]
    },
    pages: {
      type: Number,
      required: [true, "Page count is required"],
      min: [1, "Page count must be at least 1"],
      max: [10000, "Page count seems unrealistic"]
    }
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

/* ---------------------------------- Model ---------------------------------- */
const Book = mongoose.model("Book", bookSchema);

/* --------------------------------- Seed data ------------------------------- */
const books = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    price: 899,
    rating: 4.7,
    pages: 320
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Finance",
    price: 599,
    rating: 4.6,
    pages: 256
  },
  {
    title: "Ikigai",
    author: "Héctor García",
    genre: "Self-Help",
    price: 499,
    rating: 4.5,
    pages: 208
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    genre: "Finance",
    price: 399,
    rating: 4.4,
    pages: 336
  },
  {
    title: "Think Like a Monk",
    author: "Jay Shetty",
    genre: "Self-Help",
    price: 699,
    rating: 4.6,
    pages: 352
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Self-Help",
    price: 799,
    rating: 4.6,
    pages: 304
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    price: 399,
    rating: 4.6,
    pages: 208
  },
  {
    title: "1984",
    author: "George Orwell",
    genre: "Fiction",
    price: 299,
    rating: 4.7,
    pages: 328
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    genre: "Fiction",
    price: 899,
    rating: 4.8,
    pages: 309
  },
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    price: 499,
    rating: 4.4,
    pages: 180
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    price: 399,
    rating: 4.7,
    pages: 281
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "History",
    price: 999,
    rating: 4.6,
    pages: 443
  }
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
// Inserts only the books that don't already exist (matched by title),
// so the script is safe to run multiple times.
async function seedBooks() {
  await Book.init(); // make sure indexes (unique title) are ready

  const existing = await Book.find(
    { title: { $in: books.map((book) => book.title) } },
    "title"
  ).lean();

  const existingTitles = new Set(existing.map((book) => book.title));
  const newBooks = books.filter((book) => !existingTitles.has(book.title));

  if (newBooks.length === 0) {
    console.log("No new books to insert — all books are already seeded.");
    return [];
  }

  return Book.insertMany(newBooks);
}

// Fetches every book from the DB and displays it as a table
async function showBooks() {
  const allBooks = await Book.find({})
    .select("title author genre price rating pages -_id")
    .lean();

  console.log("\n--- Books in DB (amazon.books) ---");
  console.table(allBooks);
}

async function main() {
  await connectDB();

  const insertedBooks = await seedBooks();
  if (insertedBooks.length > 0) {
    console.log(
      `Inserted ${insertedBooks.length} book(s) into the 'books' collection.`
    );
  }

  const totalBooks = await Book.countDocuments();
  console.log(`Total books in DB: ${totalBooks}`);

  await showBooks();
}

/* --------------------------------- Bootstrap ------------------------------- */
// Run seeding only when executed directly (`node books.js`),
// not when this file is required as a module for its data.
if (require.main === module) {
  main()
    .catch((err) => {
      handleError(err, "Failed to seed books:");
      process.exitCode = 1;
    })
    .finally(disconnectDB);
}

module.exports = books;
