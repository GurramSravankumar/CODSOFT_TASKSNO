const express = require('express');
const router = express.Router();
const { Todo, validateTodo } = require('../models/Todo');

// GET all tasks (search, filter by completion, sort, pagination)
router.get('/', async (req, res) => {
    try {
        const { search, isCompleted, priority, category, sort = 'createdAt', page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

        if (isCompleted !== undefined) {
            query.isCompleted = isCompleted === 'true';
        }

        if (priority) query.priority = priority;
        if (category) query.category = category;

        const options = {
            sort: { [sort]: -1 },
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const todos = await Todo.find(query, null, options);
        const total = await Todo.countDocuments(query);

        res.json({
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: todos
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET single task
router.get('/:id', async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ message: 'Task not found' });
        res.json(todo);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE task
router.post('/', async (req, res) => {
    try {
        const { error } = validateTodo(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const todo = new Todo(req.body);
        await todo.save();
        res.status(201).json(todo);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// UPDATE task (including partial update for marking as complete)
router.put('/:id', async (req, res) => {
    try {
        // Validation allows optional fields, so we can partial update it for status toggle
        const { error } = validateTodo(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!todo) return res.status(404).json({ message: 'Task not found' });

        res.json(todo);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE task
router.delete('/:id', async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
