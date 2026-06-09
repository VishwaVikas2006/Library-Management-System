const API = "/api/transactions";
const USERS_API = "/api/users";
const BOOKS_API = "/api/books";

async function loadUsersAndBooks() {
  try {
    const [uRes, bRes] = await Promise.all([fetch(USERS_API), fetch(BOOKS_API)]);
    if (!uRes.ok || !bRes.ok) {
      console.error("Failed to load users or books for selects.");
      return;
    }

    const users = await uRes.json();
    const books = await bRes.json();

    const userSelect = document.getElementById("userSelect");
    const bookSelect = document.getElementById("bookSelect");

    userSelect.innerHTML = "<option value=''>Select user</option>";
    users.forEach(u => {
      const text = `${u.memberId} - ${u.name}`;
      userSelect.insertAdjacentHTML('beforeend', `<option value="${u._id}">${text}</option>`);
    });

    bookSelect.innerHTML = "<option value=''>Select book</option>";
    // Only show available books for issuing
    books.filter(b => b.available).forEach(b => {
      const text = `${b.title} - ${b.author}`;
      bookSelect.insertAdjacentHTML('beforeend', `<option value="${b._id}">${text}</option>`);
    });
  } catch (err) {
    console.error("Error loading users/books:", err);
  }
}

async function issueBook() {
  const userId = document.getElementById("userSelect").value;
  const bookId = document.getElementById("bookSelect").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!userId || !bookId || !dueDate) {
    alert("Please select user, book, and due date.");
    return;
  }

  try {
    const response = await fetch(`${API}/issue`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, bookId, dueDate })
    });

    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Unable to issue book.");
      return;
    }

    document.getElementById("userSelect").selectedIndex = 0;
    document.getElementById("bookSelect").selectedIndex = 0;
    document.getElementById("dueDate").value = "";
    alert("Book Issued");
    await loadUsersAndBooks();
    loadTransactions();
  } catch (error) {
    alert("Network error while issuing book.");
  }
}

async function returnBook(transactionId) {
  try {
    const response = await fetch(`${API}/return/${transactionId}`, { method: "PUT" });
    const data = await response.json();
    if (!response.ok) {
      alert(data.message || "Unable to return book.");
      return;
    }

    alert("Book Returned");
    await loadUsersAndBooks();
    loadTransactions();
  } catch (error) {
    alert("Network error while returning book.");
  }
}

async function loadTransactions() {
  try {
    const response = await fetch(API);
    if (!response.ok) throw new Error("Failed to load transactions.");

    const transactions = await response.json();
    let html = "";

    if (!Array.isArray(transactions) || transactions.length === 0) {
      html = "<p>No transactions found.</p>";
    } else {
      transactions.forEach(t => {
        const userName = t.userId?.name || "Unknown user";
        const bookTitle = t.bookId?.title || "Unknown book";
        const issueDate = t.issueDate ? new Date(t.issueDate).toLocaleDateString() : "Unknown date";
        html += `
          <div class="transaction-item">
              <div><strong>${userName}</strong> borrowed <strong>${bookTitle}</strong></div>
              <div>Issued: ${issueDate}</div>
              <div>Status: ${t.status}</div>
              ${t.status === "Issued" ? `<button onclick="returnBook('${t._id}')">Return</button>` : ""}
          </div>`;
      });
    }

    document.getElementById("transactionList").innerHTML = html;
  } catch (error) {
    document.getElementById("transactionList").innerHTML = "<p>Error loading transactions.</p>";
  }
}

// Initialize page data
loadUsersAndBooks();
loadTransactions();