const express = require('express');
const router = express.Router();
const { Book, validateBook } = require('../models/Book');

// GET all books
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { title: { $regex: search, $options: 'i' } },
                    { isbn: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const books = await Book.find(query, null, options).populate('author', 'name');
        const total = await Book.countDocuments(query);

        res.json({ total, page: parseInt(page), pages: Math.ceil(total / limit), data: books });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE book
router.post('/', async (req, res) => {
    try {
        const { error } = validateBook(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        let book = await Book.findOne({ isbn: req.body.isbn });
        if (book) return res.status(400).json({ message: 'Book with this ISBN already exists' });

        book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
