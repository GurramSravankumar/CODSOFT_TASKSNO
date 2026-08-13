const mongoose = require('mongoose');
const Joi = require('joi');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    isbn: { type: String, required: true, unique: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
    totalCopies: { type: Number, required: true, min: 0 },
    availableCopies: { type: Number, required: true, min: 0 }
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);

const validateBook = (book) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        isbn: Joi.string().required(),
        author: Joi.string().required(),
        totalCopies: Joi.number().min(0).required(),
        availableCopies: Joi.number().min(0).required()
    });
    return schema.validate(book);
};

module.exports = { Book, validateBook };
