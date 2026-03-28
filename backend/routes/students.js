const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get unassigned students (used by Mentors to pick)
router.get('/unassigned', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        const { data: students, error } = await supabase
            .from('users')
            .select('id, name, email, year, role, assigned_mentor_id')
            .eq('role', 'Student')
            .is('assigned_mentor_id', null);
            
        if (error) throw error;
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all students (Admin overview)
router.get('/', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        const { data: students, error } = await supabase
            .from('users')
            .select(`
                id, name, email, year, role,
                assigned_mentor:assigned_mentor_id ( id, name, email )
            `)
            .eq('role', 'Student');
            
        if (error) throw error;
        
        // Map relationship field to gracefully preserve frontend behavior
        const formatted = students.map(s => ({
            ...s,
            assignedMentor: s.assigned_mentor || null
        }));
        
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get current student profile
router.get('/me', protect, authorize('Student'), async (req, res) => {
    try {
        const { data: student, error } = await supabase
            .from('users')
            .select(`
                id, name, email, year, role,
                assigned_mentor:assigned_mentor_id ( id, name, email )
            `)
            .eq('id', req.user.id)
            .single();
            
        if (error) throw error;
        
        const formatted = {
            ...student,
            assignedMentor: student.assigned_mentor || null
        };
        
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

