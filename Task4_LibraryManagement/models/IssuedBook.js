const mongoose = require('mongoose');
const Joi = require('joi');

const issuedBookSchema = new mongoose.Schema({
    book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    issueDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    returnDate: { type: Date },
    status: { type: String, enum: ['Issued', 'Returned'], default: 'Issued' }
}, { timestamps: true });

const IssuedBook = mongoose.model('IssuedBook', issuedBookSchema);

const validateIssue = (issue) => {
    const schema = Joi.object({
        book: Joi.string().required(),
        member: Joi.string().required(),
        dueDate: Joi.date().required(),
        status: Joi.string().valid('Issued', 'Returned').optional()
    });
    return schema.validate(issue);
};

module.exports = { IssuedBook, validateIssue };
