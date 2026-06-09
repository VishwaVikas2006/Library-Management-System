const express = require("express");
const router = express.Router();

const Book = require("../models/Book");

//Add Book
router.post("/", async (req, res) => {

    try {

        const book = await Book.create(req.body);

        res.status(201).json(book);
        

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

//View All Books
router.get("/", async (req, res) => {

    try {

        const books = await Book.find();

        res.json(books);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});

// Search Book by Title (query param: ?title=...)
router.get("/search", async (req, res) => {
    try {
        const title = (req.query.title || "").trim();

        const books = await Book.find({
            title: {
                $regex: title,
                $options: "i"
            }
        });

        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
//Delete Book

router.delete("/:id", async (req, res) => {

    try {

        await Book.findByIdAndDelete(req.params.id);

        res.json({
            message: "Book Deleted"
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

});
module.exports = router;