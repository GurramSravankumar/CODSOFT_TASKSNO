const mongoose = require('mongoose');
const Joi = require('joi');

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true }
}, { timestamps: true });

const Member = mongoose.model('Member', memberSchema);

const validateMember = (member) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        phone: Joi.string().required()
    });
    return schema.validate(member);
};

module.exports = { Member, validateMember };
