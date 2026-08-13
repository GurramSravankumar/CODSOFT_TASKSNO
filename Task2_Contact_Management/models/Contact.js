const mongoose = require('mongoose');
const Joi = require('joi');

const contactSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true },
    address: { type: String },
    company: { type: String }
}, { timestamps: true });

const Contact = mongoose.model('Contact', contactSchema);

const validateContact = (contact) => {
    const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().email().required(),
        phoneNumber: Joi.string().required(),
        address: Joi.string().optional(),
        company: Joi.string().optional()
    });
    return schema.validate(contact);
};

module.exports = { Contact, validateContact };
