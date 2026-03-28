const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get unassigned students (used by Mentors to pick)
router.get('/unassigned', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        // Find students whose assignedMentor is null or missing
        const students = await User.find({ role: 'Student', $or: [{ assignedMentor: null }, { assignedMentor: { $exists: false } }] }).select('-password');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all students (Admin overview)
router.get('/', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        const students = await User.find({ role: 'Student' }).select('-password').populate('assignedMentor', 'name email');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get current student profile
router.get('/me', protect, authorize('Student'), async (req, res) => {
    try {
        const student = await User.findById(req.user.id).select('-password').populate('assignedMentor', 'name email');
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
