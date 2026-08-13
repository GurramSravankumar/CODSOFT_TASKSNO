const express = require('express');
const router = express.Router();
const { Course, validateCourse } = require('../models/Course');

// GET all courses
router.get('/', async (req, res) => {
    try {
        const { search, sort, page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { courseName: { $regex: search, $options: 'i' } },
                    { courseCode: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const options = {
            sort: sort ? { [sort]: 1 } : { createdAt: -1 },
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const courses = await Course.find(query, null, options);
        const total = await Course.countDocuments(query);

        res.json({
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: courses
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET single course
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE course
router.post('/', async (req, res) => {
    try {
        const { error } = validateCourse(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        let course = await Course.findOne({ courseCode: req.body.courseCode });
        if (course) return res.status(400).json({ message: 'Course code already exists' });

        course = new Course(req.body);
        await course.save();
        res.status(201).json(course);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// UPDATE course
router.put('/:id', async (req, res) => {
    try {
        const { error } = validateCourse(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!course) return res.status(404).json({ message: 'Course not found' });

        res.json(course);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE course
router.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json({ message: 'Course deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
