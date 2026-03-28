const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get all mentors
router.get('/', protect, authorize('Admin', 'Mentor'), async (req, res) => {
    try {
        const { data: mentors, error } = await supabase
            .from('users')
            .select('id, name, email, role')
            .eq('role', 'Mentor');

        if (error) throw error;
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

        const { data: student, error: studentError } = await supabase
            .from('users')
            .select('*')
            .eq('id', studentId)
            .eq('role', 'Student')
            .single();

        if (studentError || !student) return res.status(404).json({ message: 'Student not found' });
        if (student.assigned_mentor_id) return res.status(400).json({ message: 'Student already assigned' });

        const { data: updatedStudent, error: updateError } = await supabase
            .from('users')
            .update({ assigned_mentor_id: mId })
            .eq('id', studentId)
            .select()
            .single();
            
        if (updateError) throw updateError;

        const { data: mentor } = await supabase
            .from('users')
            .select('id, name, email')
            .eq('id', mId)
            .single();

        res.json({ message: 'Student assigned successfully', student: updatedStudent, mentor });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get assigned students for a mentor
router.get('/:id/students', protect, authorize('Mentor', 'Admin'), async (req, res) => {
    try {
        const { data: students, error } = await supabase
            .from('users')
            .select('id, name, email, year, role, assigned_mentor_id')
            .eq('assigned_mentor_id', req.params.id);
            
        if (error) throw error;
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

