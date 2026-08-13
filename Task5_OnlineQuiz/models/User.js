const mongoose = require('mongoose');
const Joi = require('joi');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Participant'], default: 'Participant' },
    certificateEligibility: { type: Boolean, default: false } // Bonus feature
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

const validateUser = (user) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        role: Joi.string().valid('Admin', 'Participant').optional()
    });
    return schema.validate(user);
};

module.exports = { User, validateUser };
