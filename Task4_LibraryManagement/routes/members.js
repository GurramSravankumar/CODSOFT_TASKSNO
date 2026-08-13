const express = require('express');
const router = express.Router();
const { Member, validateMember } = require('../models/Member');

// GET all members with pagination and search
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 10 } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        const members = await Member.find(query, null, options);
        const total = await Member.countDocuments(query);

        res.json({ total, page: parseInt(page), pages: Math.ceil(total / limit), data: members });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { error } = validateMember(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });
        const member = new Member(req.body);
        await member.save();
        res.status(201).json(member);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;
