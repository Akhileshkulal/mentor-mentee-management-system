import React, { useState, useEffect, useContext } from 'react';
import { api, AuthContext } from '../context/AuthContext';

export default function StudentDashboard() {
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        fetchProfileAndLogs();
    }, []);

    const fetchProfileAndLogs = async () => {
        try {
            const pRes = await api.get('/students/me');
            setProfile(pRes.data);
            const lRes = await api.get(`/logs/student/${user._id}`);
            setLogs(lRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Student Profile</h1>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>My Mentor</h2>
                {profile?.assignedMentor ? (
                    <div>
                        <p style={{ fontSize: '1.25rem', margin: '0 0 0.25rem' }}>{profile.assignedMentor.name}</p>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{profile.assignedMentor.email}</p>
                    </div>
                ) : (
                    <p style={{ color: 'var(--text-secondary)' }}>You have not been assigned a mentor yet.</p>
                )}
            </div>

            <div className="card">
                <h2>Interaction History</h2>
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {logs.map((log) => (
                        <div key={log._id} style={{ padding: '1.5rem', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                <span>{new Date(log.date).toLocaleDateString()}</span>
                                <span>By: {log.mentorId?.name}</span>
                            </div>
                            <p style={{ margin: '0 0 1rem', lineHeight: '1.5' }}><strong>Notes:</strong><br />{log.notes}</p>
                            <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                                <strong>Remarks:</strong> {log.remarks}
                            </div>
                        </div>
                    ))}
                    {logs.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No interaction logs found.</p>}
                </div>
            </div>
        </div>
    );
}
