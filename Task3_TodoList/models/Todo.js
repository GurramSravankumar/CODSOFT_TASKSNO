const mongoose = require('mongoose');
const Joi = require('joi');

const todoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    category: { type: String }
}, { timestamps: true });

const Todo = mongoose.model('Todo', todoSchema);

const validateTodo = (todo) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        description: Joi.string().optional(),
        isCompleted: Joi.boolean().optional(),
        dueDate: Joi.date().optional(),
        priority: Joi.string().valid('Low', 'Medium', 'High').optional(),
        category: Joi.string().optional()
    });
    return schema.validate(todo);
};

module.exports = { Todo, validateTodo };
