import React, { useState, useEffect, useContext } from 'react';
import { api, AuthContext } from '../context/AuthContext';

export default function MentorDashboard() {
    const { user } = useContext(AuthContext);
    const [myStudents, setMyStudents] = useState([]);
    const [unassigned, setUnassigned] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [logNotes, setLogNotes] = useState('');
    const [logRemarks, setLogRemarks] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [myRes, unRes] = await Promise.all([
                api.get(`/mentors/${user._id}/students`),
                api.get('/students/unassigned')
            ]);
            setMyStudents(myRes.data);
            setUnassigned(unRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const assignStudent = async (studentId) => {
        try {
            await api.post(`/mentors/assign`, { studentId });
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error assigning');
        }
    };

    const addLog = async (e) => {
        e.preventDefault();
        try {
            await api.post('/logs', {
                studentId: selectedStudent._id,
                notes: logNotes,
                remarks: logRemarks
            });
            alert('Log added successfully!');
            setSelectedStudent(null);
            setLogNotes('');
            setLogRemarks('');
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding log');
        }
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Mentor Dashboard</h1>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2>My Assigned Students</h2>
                    <div style={{ marginTop: '1rem' }}>
                        {myStudents.map(student => (
                            <div key={student._id} style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <strong>{student.name}</strong>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{student.year} | {student.email}</div>
                                    </div>
                                    <button onClick={() => setSelectedStudent(student)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>Add Log</button>
                                </div>
                            </div>
                        ))}
                        {myStudents.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No students assigned yet.</p>}
                    </div>
                </div>

                <div>
                    <div className="card" style={{ marginBottom: '1.5rem' }}>
                        <h2>Available Students</h2>
                        <div style={{ marginTop: '1rem' }}>
                            {unassigned.map(student => (
                                <div key={student._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
                                    <span>{student.name} ({student.year})</span>
                                    <button onClick={() => assignStudent(student._id)} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Assign to me</button>
                                </div>
                            ))}
                            {unassigned.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No unassigned students.</p>}
                        </div>
                    </div>

                    {selectedStudent && (
                        <div className="card">
                            <h2>Add Interaction Log</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>For: {selectedStudent.name}</p>
                            <form onSubmit={addLog}>
                                <div className="input-group">
                                    <label className="input-label">Notes</label>
                                    <textarea
                                        className="input-field"
                                        rows="3"
                                        value={logNotes}
                                        onChange={e => setLogNotes(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Remarks</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        value={logRemarks}
                                        onChange={e => setLogRemarks(e.target.value)}
                                        required
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Log</button>
                                    <button type="button" onClick={() => setSelectedStudent(null)} className="btn btn-secondary">Cancel</button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
