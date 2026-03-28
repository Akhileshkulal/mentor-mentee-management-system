const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Mentor', 'Student'], required: true },

    // Mentor-specific
    assignedStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

    // Student-specific
    assignedMentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    year: { type: String } // e.g., '1st Year', '2nd Year', '3rd Year', '4th Year'
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
