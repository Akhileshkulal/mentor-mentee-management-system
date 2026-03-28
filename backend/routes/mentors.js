const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get all mentors
router.get('/', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        const mentors = await User.find({ role: 'Mentor' }).select('-password');
        res.json(mentors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Mentor assigns an unassigned student to themselves
router.post('/assign', protect, authorize('Mentor', 'Admin'), async (req, res) => {
    try {
        const { studentId, mentorId } = req.body;
        const mId = mentorId || req.user.id; // default to requesting mentor

        const student = await User.findOne({ _id: studentId, role: 'Student' });
        if (!student) return res.status(404).json({ message: 'Student not found' });
        if (student.assignedMentor) return res.status(400).json({ message: 'Student already assigned' });

        student.assignedMentor = mId;
        await student.save();

        const mentor = await User.findById(mId);
        if (!mentor.assignedStudents.includes(student._id)) {
            mentor.assignedStudents.push(student._id);
            await mentor.save();
        }

        res.json({ message: 'Student assigned successfully', student, mentor });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get assigned students for a mentor
router.get('/:id/students', protect, authorize('Mentor', 'Admin'), async (req, res) => {
    try {
        const students = await User.find({ assignedMentor: req.params.id }).select('-password');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
