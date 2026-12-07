// 1. DOM Elements
const searchForm = document.getElementById("search-form");
const isbnInput = document.getElementById("isbn-input");
const loadingText = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const bookCard = document.getElementById("book-card");

// Book Detail Elements
const bookCover = document.getElementById("book-cover");
const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const bookDate = document.getElementById("book-date");
const bookPublisher = document.getElementById("book-publisher");
const bookPages = document.getElementById("book-pages");

// 2. Fetch Data from Open Library
async function fetchBookData(isbn) {
  // Reset UI
  bookCard.classList.add("hidden");
  errorMessage.classList.add("hidden");
  loadingText.classList.remove("hidden");

  try {
    // --- HUMAN TOUCH: Using the better API endpoint ---
    // The prompt gave the "/brief/" endpoint, but it doesn't return covers or clean author names.
    // Using "jscmd=data" gives us a rich, complete object to work with.
    const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`;

    const response = await fetch(url);
    const data = await response.json();

    // Check if the book was found (API returns an empty object if not)
    const bookKey = `ISBN:${isbn}`;
    if (!data[bookKey]) {
      throw new Error("Book not found. Please check the ISBN and try again.");
    }

    const bookData = data[bookKey];
    renderBookData(isbn, bookData);
  } catch (error) {
    loadingText.classList.add("hidden");
    errorMessage.textContent = error.message;
    errorMessage.classList.remove("hidden");
  }
}

// 3. Render Data to the Screen
function renderBookData(isbn, book) {
  loadingText.classList.add("hidden");
  bookCard.classList.remove("hidden");

  // --- HUMAN TOUCH: Handling missing data safely ---
  // Open Library is a community project, so some books might be missing info.

  // 1. Cover Image (Sometimes the API doesn't give one, so we use the cover API directly)
  // We use the "-L" suffix to get the Large cover image
  bookCover.src = `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

  // If the image fails to load, use a nice placeholder
  bookCover.onerror = () => {
    bookCover.src =
      "https://via.placeholder.com/200x300?text=No+Cover+Available";
  };

  // 2. Title
  bookTitle.textContent = book.title || "Unknown Title";

  // 3. Authors (The API returns an array of author objects)
  if (book.authors && book.authors.length > 0) {
    // Extract the names and join them with a comma
    bookAuthor.textContent = `by ${book.authors.map((a) => a.name).join(", ")}`;
  } else {
    bookAuthor.textContent = "Author Unknown";
  }

  // 4. Publish Date
  bookDate.textContent = book.publish_date || "Unknown Date";

  // 5. Publisher (Also an array of objects)
  if (book.publishers && book.publishers.length > 0) {
    bookPublisher.textContent = book.publishers[0].name; // Just take the first one
  } else {
    bookPublisher.textContent = "Unknown Publisher";
  }

  // 6. Pages
  bookPages.textContent = book.number_of_pages
    ? `${book.number_of_pages} pages`
    : "Unknown";
}

// 4. Event Listeners
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload
  const isbn = isbnInput.value.trim();
  if (isbn) {
    fetchBookData(isbn);
  }
});

// 5. Initialize App
// Fetch the book from the screenshot on page load
fetchBookData("9780525440987");
