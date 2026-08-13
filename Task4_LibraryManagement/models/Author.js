const mongoose = require('mongoose');
const Joi = require('joi');

const authorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bio: { type: String }
}, { timestamps: true });

const Author = mongoose.model('Author', authorSchema);

const validateAuthor = (author) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        bio: Joi.string().optional()
    });
    return schema.validate(author);
};

module.exports = { Author, validateAuthor };
