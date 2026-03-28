import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';

export default function AdminDashboard() {
    const [mentors, setMentors] = useState([]);
    const [students, setStudents] = useState([]);
    const [mentorReport, setMentorReport] = useState([]);
    const [yearReport, setYearReport] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [mRes, sRes, mrRes, yrRes] = await Promise.all([
                api.get('/mentors'),
                api.get('/students'),
                api.get('/reports/mentors'),
                api.get('/reports/year')
            ]);
            setMentors(mRes.data);
            setStudents(sRes.data);
            setMentorReport(mrRes.data);
            setYearReport(yrRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>

            <div className="grid grid-cols-2" style={{ marginBottom: '2rem' }}>
                <div className="card">
                    <h3 style={{ color: 'var(--text-secondary)' }}>Total Mentors</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0' }}>{mentors.length}</p>
                </div>
                <div className="card">
                    <h3 style={{ color: 'var(--text-secondary)' }}>Total Students</h3>
                    <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0' }}>{students.length}</p>
                </div>
            </div>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2>Mentor Reports (Interactions)</h2>
                    <div style={{ marginTop: '1rem' }}>
                        {mentorReport.map(report => (
                            <div key={report._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
                                <span>{report.mentorName}</span>
                                <span className="badge">{report.interactionCount} logs</span>
                            </div>
                        ))}
                        {mentorReport.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No interaction logs recorded.</p>}
                    </div>
                </div>

                <div className="card">
                    <h2>Year-wise Overview</h2>
                    <div style={{ marginTop: '1rem' }}>
                        {yearReport.map(report => (
                            <div key={report.year} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
                                <span>{report.year}</span>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{report.studentsCount} Students</span>
                                    <span className="badge">{report.interactions} Interactions</span>
                                </div>
                            </div>
                        ))}
                        {yearReport.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No year data.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
