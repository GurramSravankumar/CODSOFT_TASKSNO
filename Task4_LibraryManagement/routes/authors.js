const express = require('express');
const router = express.Router();
const { Author, validateAuthor } = require('../models/Author');

router.post('/', async (req, res) => {
    try {
        const { error } = validateAuthor(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });
        const author = new Author(req.body);
        await author.save();
        res.status(201).json(author);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
