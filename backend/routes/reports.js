const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const { protect, authorize } = require('../middleware/authMiddleware');

// Mentor-wise report (Number of interactions per mentor)
router.get('/mentors', protect, authorize('Admin'), async (req, res) => {
    try {
        const { data: logs, error } = await supabase
            .from('interaction_logs')
            .select(`mentor_id, mentor:mentor_id ( name, email )`);

        if (error) throw error;

        const reportsMap = {};
        logs.forEach(log => {
            if (!log.mentor) return;
            const mid = log.mentor_id;
            if (!reportsMap[mid]) {
                reportsMap[mid] = { 
                    _id: mid, 
                    mentorName: log.mentor.name, 
                    email: log.mentor.email, 
                    interactionCount: 0 
                };
            }
            reportsMap[mid].interactionCount++;
        });

        res.json(Object.values(reportsMap));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Year-wise overview report
router.get('/year', protect, authorize('Admin'), async (req, res) => {
    try {
        const { data: students, error: studentError } = await supabase
            .from('users')
            .select('*')
            .eq('role', 'Student');
            
        const { data: logs, error: logError } = await supabase
            .from('interaction_logs')
            .select('*');

        if (studentError) throw studentError;
        if (logError) throw logError;

        let yearData = {};
        students.forEach(st => {
            const yr = st.year || 'Unknown';
            if (!yearData[yr]) yearData[yr] = { studentsCount: 0, interactions: 0 };
            yearData[yr].studentsCount += 1;
        });

        logs.forEach(log => {
            const student = students.find(s => s.id === log.student_id);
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

