const express = require('express');
const router = express.Router();
const { Student, validateStudent } = require('../models/Student');

// GET all students (with search, sort, pagination)
router.get('/', async (req, res) => {
    try {
        const { search, sort, page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { firstName: { $regex: search, $options: 'i' } },
                    { lastName: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const options = {
            sort: sort ? { [sort]: 1 } : { createdAt: -1 },
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const students = await Student.find(query, null, options);
        const total = await Student.countDocuments(query);

        res.json({
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: students
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET single student
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE student
router.post('/', async (req, res) => {
    try {
        const { error } = validateStudent(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        let student = await Student.findOne({ email: req.body.email });
        if (student) return res.status(400).json({ message: 'Student with this email already exists' });

        student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// UPDATE student
router.put('/:id', async (req, res) => {
    try {
        const { error } = validateStudent(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!student) return res.status(404).json({ message: 'Student not found' });

        res.json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE student
router.delete('/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: 'Student not found' });
        res.json({ message: 'Student deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
