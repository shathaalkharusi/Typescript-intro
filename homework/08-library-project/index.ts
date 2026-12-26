// Task 8: library-project (Hard)
// Build a small library with types. You write the types and all the functions. Do not use the DOM: the project runs in the Terminal.
//
// - Step 1: write the type Status ("available" or "borrowed") and the interface Book: id (number), title (text), author (text), year (number), status (Status) and borrowedBy (text, optional).
// - Step 2: addBook(books, title, author, year) returns a NEW array with one more book at the end. The id is the old length plus 1. The status is "available".
// - Step 3: findByAuthor(books, author) returns the books of this author.
// - Step 4: findById(books, id) returns the book or undefined.
// - Step 5: borrowBook(books, id, person) returns a NEW array where this book has the status "borrowed" and borrowedBy is the person. If there is no such book, or it is already borrowed, return the same array.
// - Step 6: returnBook(books, id) returns a NEW array where this book has the status "available" and borrowedBy is undefined.
// - Step 7: countByStatus(books) returns an object with the number of books for every status. Use the type Record<Status, number>.
// - Step 8: describe(book) returns a text like: Dune by Frank Herbert (1965) - available. For a borrowed book the end is: - borrowed by Ana.
// - Step 9: oldest(books) returns the book with the smallest year, or undefined for an empty array.
// - Do not change the code at the bottom. Do not use any, the sign ! or as. After each step run: npx tsc --noEmit. The red lines go away one by one.
// - Run: npx tsx index.ts
//
// Expected result:
// 3
// Emma, Persuasion
// Emma
// not found
// Dune by Frank Herbert (1965) - borrowed by Ana
// Emma by Jane Austen (1815) - available
// 2 1
// Dune by Frank Herbert (1965) - available
// Emma
// empty

// Step 1: write Status and Book here.
type Status = "available" | "borrowed";

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  status: Status;
  borrowedBy?: string;
}

// Steps 2 to 9: write the functions here.

function addBook(
  books: Book[],
  title: string,
  author: string,
  year: number
): Book[] {
  const newBook: Book = {
    id: books.length + 1,
    title: title,
    author: author,
    year: year,
    status: "available",
  };

  return [...books, newBook];
}

function findByAuthor(books: Book[], author: string): Book[] {
  return books.filter((book) => book.author === author);
}

function findById(books: Book[], id: number): Book | undefined {
  return books.find((book) => book.id === id);
}
function borrowBook(
  books: Book[],
  id: number,
  person: string
): Book[] {
  const book = findById(books, id);

  if (!book || book.status === "borrowed") {
    return books;
  }

  return books.map((book) =>
    book.id === id
      ? { ...book, status: "borrowed", borrowedBy: person }
      : book
  );
}

function returnBook(books: Book[], id: number): Book[] {
  return books.map((book) =>
    book.id === id
      ? { ...book, status: "available", borrowedBy: undefined }
      : book
  );
}
function countByStatus(books: Book[]): Record<Status, number> {
  const counts: Record<Status, number> = {
    available: 0,
    borrowed: 0,
  };

  for (const book of books) {
    counts[book.status]++;
  }

  return counts;
}
function describe(book: Book): string {
  if (book.status === "borrowed") {
    return `${book.title} by ${book.author} (${book.year}) - borrowed by ${book.borrowedBy}`;
  }

  return `${book.title} by ${book.author} (${book.year}) - available`;
}

function oldest(books: Book[]): Book | undefined {
  return books.reduce<Book | undefined>((oldestBook, book) => {
    if (!oldestBook || book.year < oldestBook.year) {
      return book;
    }

    return oldestBook;
  }, undefined);
}

let books: Book[] = [];
books = addBook(books, "Dune", "Frank Herbert", 1965);
books = addBook(books, "Emma", "Jane Austen", 1815);
books = addBook(books, "Persuasion", "Jane Austen", 1817);

console.log(books.length);
console.log(findByAuthor(books, "Jane Austen").map((book) => book.title).join(", "));
console.log(findById(books, 2)?.title);
console.log(findById(books, 9)?.title ?? "not found");

books = borrowBook(books, 1, "Ana");
books = borrowBook(books, 1, "Max");
books = borrowBook(books, 9, "Max");

console.log(describe(books[0]));
console.log(describe(books[1]));

const counts = countByStatus(books);
console.log(counts.available + " " + counts.borrowed);

books = returnBook(books, 1);

console.log(describe(books[0]));
console.log(oldest(books)?.title);
console.log(oldest([])?.title ?? "empty");
