const mongoose = require('mongoose');
const Joi = require('joi');

const quizResultSchema = new mongoose.Schema({
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    isPassed: { type: Boolean, required: true }
}, { timestamps: true });

const QuizResult = mongoose.model('QuizResult', quizResultSchema);

const validateResultSubmission = (submission) => {
    const schema = Joi.object({
        quizId: Joi.string().required(),
        userId: Joi.string().required(),
        answers: Joi.array().items(
            Joi.object({
                questionId: Joi.string().required(),
                selectedOptionIndex: Joi.number().required()
            })
        ).required()
    });
    return schema.validate(submission);
};

module.exports = { QuizResult, validateResultSubmission };
