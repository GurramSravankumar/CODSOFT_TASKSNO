const mongoose = require('mongoose');
const Joi = require('joi');

const enrollmentSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    enrollmentDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Active', 'Completed', 'Dropped'], default: 'Active' }
}, { timestamps: true });

// Prevent duplicate enrollments
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

const validateEnrollment = (enrollment) => {
    const schema = Joi.object({
        student: Joi.string().required(),
        course: Joi.string().required(),
        status: Joi.string().valid('Active', 'Completed', 'Dropped').optional()
    });
    return schema.validate(enrollment);
};

module.exports = { Enrollment, validateEnrollment };
