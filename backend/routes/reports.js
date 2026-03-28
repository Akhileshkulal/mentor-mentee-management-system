const express = require('express');
const router = express.Router();
const InteractionLog = require('../models/InteractionLog');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

// Mentor-wise report (Number of interactions per mentor)
router.get('/mentors', protect, authorize('Admin'), async (req, res) => {
    try {
        const reports = await InteractionLog.aggregate([
            { $group: { _id: "$mentorId", interactionCount: { $sum: 1 } } },
            { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'mentor' } },
            { $unwind: "$mentor" },
            { $project: { _id: 1, mentorName: "$mentor.name", email: "$mentor.email", interactionCount: 1 } }
        ]);
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Year-wise overview report
router.get('/year', protect, authorize('Admin'), async (req, res) => {
    try {
        const students = await User.find({ role: 'Student' });
        const logs = await InteractionLog.find();

        let yearData = {};
        students.forEach(st => {
            const yr = st.year || 'Unknown';
            if (!yearData[yr]) yearData[yr] = { studentsCount: 0, interactions: 0 };
            yearData[yr].studentsCount += 1;
        });

        logs.forEach(log => {
            const student = students.find(s => s._id.toString() === log.studentId.toString());
            if (student) {
                const yr = student.year || 'Unknown';
                if (yearData[yr]) yearData[yr].interactions += 1;
            }
        });

        const result = Object.keys(yearData).map(k => ({ year: k, ...yearData[k] }));
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
