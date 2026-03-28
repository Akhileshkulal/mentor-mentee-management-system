import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [year, setYear] = useState('');
    const [error, setError] = useState('');
    const { registerCall } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerCall(name, email, password, role, year);
            alert('Registration successful! Please sign in.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Create an Account</h2>
                {error && <div style={{ color: '#ef4444', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input type="text" className="input-field" value={name} onChange={e => setName(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label className="input-label">I am a...</label>
                        <select className="input-field" value={role} onChange={e => setRole(e.target.value)}>
                            <option value="Student">Student</option>
                            <option value="Mentor">Mentor</option>
                            <option value="Admin">Administrator</option>
                        </select>
                    </div>

                    {role === 'Student' && (
                        <div className="input-group">
                            <label className="input-label">Academic Year</label>
                            <select className="input-field" value={year} onChange={e => setYear(e.target.value)} required>
                                <option value="">Select Year...</option>
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                            </select>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>Sign Up</button>
                    <div style={{ textAlign: 'center', fontSize: '0.875rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
                        <Link to="/login" style={{ color: 'var(--accent-primary)' }}>Sign In</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
