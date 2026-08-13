const express = require('express');
const router = express.Router();
const { IssuedBook, validateIssue } = require('../models/IssuedBook');
const { Book } = require('../models/Book');
const { Member } = require('../models/Member');

// ISSUE a book
router.post('/', async (req, res) => {
    try {
        const { error } = validateIssue(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const book = await Book.findById(req.body.book);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        if (book.availableCopies <= 0) return res.status(400).json({ message: 'Book is not available for issue' });

        const member = await Member.findById(req.body.member);
        if (!member) return res.status(404).json({ message: 'Member not found' });

        const activeIssue = await IssuedBook.findOne({ book: req.body.book, member: req.body.member, status: 'Issued' });
        if (activeIssue) return res.status(400).json({ message: 'Member has already issued this book' });

        const issue = new IssuedBook(req.body);
        await issue.save();

        book.availableCopies -= 1;
        await book.save();

        res.status(201).json(issue);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// RETURN a book
router.post('/:id/return', async (req, res) => {
    try {
        const issue = await IssuedBook.findById(req.params.id);
        if (!issue) return res.status(404).json({ message: 'Issue record not found' });
        if (issue.status === 'Returned') return res.status(400).json({ message: 'Book is already returned' });

        issue.status = 'Returned';
        issue.returnDate = new Date();
        await issue.save();

        const book = await Book.findById(issue.book);
        if (book) {
            book.availableCopies += 1;
            await book.save();
        }

        res.json({ message: 'Book returned successfully', data: issue });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
