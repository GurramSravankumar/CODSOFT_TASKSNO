const mongoose = require('mongoose');
const Joi = require('joi');

const courseSchema = new mongoose.Schema({
    courseName: { type: String, required: true },
    courseCode: { type: String, required: true, unique: true },
    description: { type: String },
    credits: { type: Number, required: true, min: 1, max: 10 }
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);

const validateCourse = (course) => {
    const schema = Joi.object({
        courseName: Joi.string().required(),
        courseCode: Joi.string().required(),
        description: Joi.string().optional(),
        credits: Joi.number().min(1).max(10).required()
    });
    return schema.validate(course);
};

module.exports = { Course, validateCourse };
