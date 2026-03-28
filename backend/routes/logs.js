const express = require('express');
const router = express.Router();
const InteractionLog = require('../models/InteractionLog');
const { protect, authorize } = require('../middleware/authMiddleware');

// Add log
router.post('/', protect, authorize('Mentor'), async (req, res) => {
    try {
        const { studentId, notes, remarks } = req.body;
        const log = await InteractionLog.create({
            mentorId: req.user.id,
            studentId,
            notes,
            remarks
        });
        res.status(201).json(log);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get logs for a student
router.get('/student/:studentId', protect, async (req, res) => {
    try {
        const logs = await InteractionLog.find({ studentId: req.params.studentId })
            .populate('mentorId', 'name email')
            .sort({ date: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
