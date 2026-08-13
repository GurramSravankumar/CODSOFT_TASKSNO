const express = require('express');
const router = express.Router();
const { Enrollment, validateEnrollment } = require('../models/Enrollment');
const { Student } = require('../models/Student');
const { Course } = require('../models/Course');

// GET enrollments
router.get('/', async (req, res) => {
    try {
        const { studentId, courseId, status, page = 1, limit = 10 } = req.query;
        let query = {};

        if (studentId) query.student = studentId;
        if (courseId) query.course = courseId;
        if (status) query.status = status;

        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit),
            sort: { enrollmentDate: -1 }
        };

        const enrollments = await Enrollment.find(query, null, options)
            .populate('student', 'firstName lastName email')
            .populate('course', 'courseName courseCode');

        const total = await Enrollment.countDocuments(query);

        res.json({
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: enrollments
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE enrollment
router.post('/', async (req, res) => {
    try {
        const { error } = validateEnrollment(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const student = await Student.findById(req.body.student);
        if (!student) return res.status(404).json({ message: 'Student not found' });

        const course = await Course.findById(req.body.course);
        if (!course) return res.status(404).json({ message: 'Course not found' });

        let enrollment = await Enrollment.findOne({ student: req.body.student, course: req.body.course });
        if (enrollment) return res.status(400).json({ message: 'Student is already enrolled in this course' });

        enrollment = new Enrollment(req.body);
        await enrollment.save();

        enrollment = await enrollment.populate('student', 'firstName lastName email');
        enrollment = await enrollment.populate('course', 'courseName courseCode');

        res.status(201).json(enrollment);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// UPDATE enrollment status
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        if (!['Active', 'Completed', 'Dropped'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const enrollment = await Enrollment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate('student', 'firstName lastName email').populate('course', 'courseName courseCode');

        if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });

        res.json(enrollment);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE enrollment
router.delete('/:id', async (req, res) => {
    try {
        const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
        if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
        res.json({ message: 'Enrollment removed successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
