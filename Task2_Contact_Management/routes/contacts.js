const express = require('express');
const router = express.Router();
const { Contact, validateContact } = require('../models/Contact');

// GET all contacts (search, sort, pagination)
router.get('/', async (req, res) => {
    try {
        const { search, sort, page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { firstName: { $regex: search, $options: 'i' } },
                    { lastName: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } },
                    { phoneNumber: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const options = {
            sort: sort ? { [sort]: 1 } : { createdAt: -1 },
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const contacts = await Contact.find(query, null, options);
        const total = await Contact.countDocuments(query);

        res.json({
            total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            data: contacts
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// GET single contact
router.get('/:id', async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) return res.status(404).json({ message: 'Contact not found' });
        res.json(contact);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE contact
router.post('/', async (req, res) => {
    try {
        const { error } = validateContact(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        let existingContact = await Contact.findOne({ email: req.body.email });
        if (existingContact) return res.status(400).json({ message: 'Contact with this email already exists' });

        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// UPDATE contact
router.put('/:id', async (req, res) => {
    try {
        const { error } = validateContact(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        let existingContact = await Contact.findOne({ email: req.body.email, _id: { $ne: req.params.id } });
        if (existingContact) return res.status(400).json({ message: 'Another contact with this email already exists' });

        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!contact) return res.status(404).json({ message: 'Contact not found' });

        res.json(contact);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE contact
router.delete('/:id', async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) return res.status(404).json({ message: 'Contact not found' });
        res.json({ message: 'Contact deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
