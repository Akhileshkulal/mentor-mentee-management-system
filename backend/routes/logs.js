const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const { protect, authorize } = require('../middleware/authMiddleware');

// Add log
router.post('/', protect, authorize('Mentor'), async (req, res) => {
    try {
        const { studentId, notes, remarks } = req.body;
        
        const { data: log, error } = await supabase
            .from('interaction_logs')
            .insert([{ 
                mentor_id: req.user.id, 
                student_id: studentId, 
                notes, 
                remarks 
            }])
            .select()
            .single();
            
        if (error) throw error;
        
        // Match expected Mongoose field names
        res.status(201).json({
            ...log,
            mentorId: log.mentor_id,
            studentId: log.student_id
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get logs for a student
router.get('/student/:studentId', protect, async (req, res) => {
    try {
        const { data: logs, error } = await supabase
            .from('interaction_logs')
            .select(`
                id, date, notes, remarks,
                mentor:mentor_id ( id, name, email )
            `)
            .eq('student_id', req.params.studentId)
            .order('date', { ascending: false });
            
        if (error) throw error;
        
        const formattedLogs = logs.map(l => ({
            ...l,
            mentorId: l.mentor || null
        }));
        
        res.json(formattedLogs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

