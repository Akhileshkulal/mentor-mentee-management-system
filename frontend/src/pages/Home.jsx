import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, BarChart } from 'lucide-react';

export default function Home() {
    return (
        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                Welcome to RouteConnect
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                The ultimate platform for seamlessly managing mentor-mentee relationships, tracking interactions, and analyzing student progress.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '4rem' }}>
                <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Get Started (Sign Up)
                </Link>
                <Link to="/login" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Sign In
                </Link>
            </div>

            <div className="grid grid-cols-3" style={{ textAlign: 'left', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
                <div className="card">
                    <Users size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
                    <h3>Role-Based Access</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Dedicated portals for Admins, Mentors, and Students with robust security.</p>
                </div>
                <div className="card">
                    <BookOpen size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
                    <h3>Log Interactions</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Mentors can seamlessly assign students and maintain detailed logs of academic progress.</p>
                </div>
                <div className="card">
                    <BarChart size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
                    <h3>Analytics Check</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Admins can quickly generate multidimensional reports scaling by mentor interaction levels.</p>
                </div>
            </div>
        </div>
    );
}
