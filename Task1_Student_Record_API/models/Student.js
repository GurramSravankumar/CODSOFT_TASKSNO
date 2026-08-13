const mongoose = require('mongoose');
const Joi = require('joi');

const studentSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    dateOfBirth: { type: Date, required: true },
    address: { type: String },
    contactNumber: { type: String }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

const validateStudent = (student) => {
    const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().email().required(),
        dateOfBirth: Joi.date().required(),
        address: Joi.string().optional(),
        contactNumber: Joi.string().optional(),
    });
    return schema.validate(student);
};

module.exports = { Student, validateStudent };
