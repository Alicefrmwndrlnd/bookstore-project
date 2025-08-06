const API_URL = "https://bookstore-api-six.vercel.app/api/books";
const bookForm = document.getElementById("book-form");
const booksContainer = document.getElementById("books-container");

document.addEventListener("DOMContentLoaded", fetchBooks);

function fetchBooks() {
  fetch(API_URL)
    .then(res => res.json())
    .then(books => {
      renderBooks(books);
    })
    .catch(err => console.error("GET Error:", err));
}

function renderBooks(books) {
  booksContainer.innerHTML = "";

  books.forEach(book => {
    const bookDiv = document.createElement("div");
    bookDiv.className = "book";
    bookDiv.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Publisher:</strong> ${book.publisher}</p>
      <button class="delete-btn" data-id="${book._id}">Delete</button>
    `;
    booksContainer.appendChild(bookDiv);
  });

  // Add delete button listeners
  const deleteButtons = document.querySelectorAll(".delete-btn");
  deleteButtons.forEach(button => {
    button.addEventListener("click", function () {
      const bookId = this.getAttribute("data-id");
      if (bookId) deleteBook(bookId);
    });
  });
}

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const newBook = {
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    publisher: document.getElementById("publisher").value.trim()
  };

  if (!newBook.title || !newBook.author || !newBook.publisher) {
    alert("Please fill out all fields.");
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newBook)
  })
    .then(res => res.json())
    .then(data => {
      console.log("Book added:", data);
      bookForm.reset();
      fetchBooks();
    })
    .catch(err => console.error("POST Error:", err));
});


function deleteBook(bookId) {
  fetch(`${API_URL}/${bookId}`, {
    method: "DELETE"
  })
    .then(res => res.json())
    .then(data => {
      console.log("Book deleted:", data);
      fetchBooks(); 
    })
    .catch(err => console.error("DELETE Error:", err));
}
