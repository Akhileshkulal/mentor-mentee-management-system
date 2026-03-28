const mongoose = require('mongoose');

const interactionLogSchema = new mongoose.Schema({
    date: { type: Date, required: true, default: Date.now },
    notes: { type: String, required: true },
    remarks: { type: String, required: true },
    mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('InteractionLog', interactionLogSchema);
