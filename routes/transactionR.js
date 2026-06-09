const express = require("express");
const router = express.Router();

const Book = require("../models/Book");
const Transaction = require("../models/Transaction");
const User = require("../models/User");

// Issue Book
router.post("/issue", async (req, res) => {
  try {
    const { userId, bookId, dueDate } = req.body;

    if (!userId || !bookId || !dueDate) {
      return res.status(400).json({ message: "User ID, Book ID, and due date are required." });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found." });
    }

    if (!book.available) {
      return res.status(400).json({ message: "Book Not Available" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const due = new Date(dueDate);
    if (Number.isNaN(due.getTime())) {
      return res.status(400).json({ message: "Invalid due date." });
    }

    const transaction = await Transaction.create({ userId, bookId, dueDate: due });

    book.available = false;
    await book.save();

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Return Book
router.put("/return/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found." });
    }

    if (transaction.status === "Returned") {
      return res.status(400).json({ message: "Book already returned." });
    }

    const book = await Book.findById(transaction.bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found for this transaction." });
    }

    transaction.status = "Returned";
    transaction.returnDate = new Date();
    await transaction.save();

    book.available = true;
    await book.save();

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// View Transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find().populate("bookId").populate("userId");

    // Filter out transactions that reference missing books or users to keep UI stable
    const valid = transactions.filter((t) => t.bookId && t.userId);
    res.json(valid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;