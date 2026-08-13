const express = require('express');
const router = express.Router();
const { QuizResult, validateResultSubmission } = require('../models/QuizResult');
const { Quiz } = require('../models/Quiz');
const { User } = require('../models/User');

// SUBMIT Quiz and Calculate Score
router.post('/submit', async (req, res) => {
    try {
        const { error } = validateResultSubmission(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const quiz = await Quiz.findById(req.body.quizId);
        if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

        const user = await User.findById(req.body.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        let score = 0;

        // Compute score
        req.body.answers.forEach(submitAnswer => {
            const question = quiz.questions.id(submitAnswer.questionId);
            if (question) {
                if (question.correctAnswerIndex === submitAnswer.selectedOptionIndex) {
                    score += 1;
                } else if (quiz.negativeMarking) {
                    score -= 0.25; // Bonus feature
                }
            }
        });

        score = Math.max(0, score);
        const isPassed = (score / quiz.questions.length) >= 0.5;

        // Save result
        const result = new QuizResult({
            quiz: quiz._id,
            user: user._id,
            score,
            totalQuestions: quiz.questions.length,
            isPassed
        });

        await result.save();

        if (isPassed) {
            user.certificateEligibility = true;
            await user.save();
        }

        res.status(201).json({ message: 'Quiz submitted successfully', result });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET Leaderboard for a quiz
router.get('/leaderboard/:quizId', async (req, res) => {
    try {
        const results = await QuizResult.find({ quiz: req.params.quizId })
            .sort({ score: -1 })
            .populate('user', 'username email')
            .limit(10);

        res.json(results);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
