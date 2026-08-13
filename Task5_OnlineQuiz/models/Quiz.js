const mongoose = require('mongoose');
const Joi = require('joi');

const questionSchema = new mongoose.Schema({
    questionText: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswerIndex: { type: Number, required: true, min: 0 }
});

const quizSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    timerMinutes: { type: Number, default: 0 }, // Bonus feature 
    negativeMarking: { type: Boolean, default: false }, // Bonus feature
    questions: [questionSchema]
}, { timestamps: true });

const Quiz = mongoose.model('Quiz', quizSchema);

const validateQuiz = (quiz) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        description: Joi.string().optional(),
        createdBy: Joi.string().required(),
        timerMinutes: Joi.number().min(0).optional(),
        negativeMarking: Joi.boolean().optional(),
        questions: Joi.array().items(
            Joi.object({
                questionText: Joi.string().required(),
                options: Joi.array().items(Joi.string()).min(2).required(),
                correctAnswerIndex: Joi.number().min(0).required()
            })
        ).min(1).required()
    });
    return schema.validate(quiz);
};

module.exports = { Quiz, validateQuiz };
