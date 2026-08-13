const express = require('express');
const router = express.Router();
const { Quiz, validateQuiz } = require('../models/Quiz');
const { auth, adminAuth } = require('../middleware/auth');

// CREATE a quiz (Requires Admin)
router.post('/', adminAuth, async (req, res) => {
    try {
        const { error } = validateQuiz(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const quiz = new Quiz(req.body);
        await quiz.save();
        res.status(201).json(quiz);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET all quizzes
router.get('/', async (req, res) => {
    try {
        const quizzes = await Quiz.find().select('-questions.correctAnswerIndex'); // Hide answers
        res.json(quizzes);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET specific quiz by ID (Bonus: limit query logic to fetch randomly if needed)
router.get('/:id', async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).select('-questions.correctAnswerIndex');
        if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
        res.json(quiz);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
