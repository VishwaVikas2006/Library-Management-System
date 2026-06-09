const API = "/api/books";

async function addBook() {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();

  if (!title || !author) {
    alert("Please enter both title and author.");
    return;
  }

  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, author })
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Unable to add book.");
      return;
    }

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    alert("Book Added");
    loadBooks();
  } catch (error) {
    alert("Network error while adding book.");
  }
}

async function loadBooks() {
  try {
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error("Failed to load books.");
    }

    const books = await response.json();

    if (!Array.isArray(books)) {
      throw new Error("Invalid book data.");
    }

    let html = "";
    books.forEach(book => {
      html += `
        <div class="book-item">
            <strong>${book.title}</strong> - ${book.author}
            <div>Status: ${book.available ? "Available" : "Issued"}</div>
            <button onclick="deleteBook('${book._id}')">Delete</button>
        </div>`;
    });

    document.getElementById("bookList").innerHTML = html;
  } catch (error) {
    document.getElementById("bookList").innerHTML = "<p>Error loading books.</p>";
  }
}

loadBooks();

async function deleteBook(id) {
  try {
    const response = await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Unable to delete book.");
      return;
    }

    loadBooks();
  } catch (error) {
    alert("Network error while deleting book.");
  }
}

async function searchBook() {
  const title = document.getElementById("searchTitle").value.trim();

  if (!title) {
    loadBooks();
    return;
  }

  try {
    const response = await fetch(`${API}/search?title=${encodeURIComponent(title)}`);
    if (!response.ok) {
      throw new Error("Search failed.");
    }

    const books = await response.json();
    let html = "";

    books.forEach(book => {
      html += `
        <div class="book-item">
            <strong>${book.title}</strong> - ${book.author}
            <div>Status: ${book.available ? "Available" : "Issued"}</div>
            <button onclick="deleteBook('${book._id}')">Delete</button>
        </div>`;
    });

    document.getElementById("bookList").innerHTML = html;
  } catch (error) {
    document.getElementById("bookList").innerHTML = "<p>Error searching for books.</p>";
  }
}