import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import MentorDashboard from './pages/MentorDashboard';
import StudentDashboard from './pages/StudentDashboard';

function ProtectedRoute({ children, reqRole }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading App...</div>;
  if (!user) return <Navigate to="/login" />;
  if (reqRole && user.role !== reqRole) return <Navigate to="/" />;
  return children;
}

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div className="app-main">
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={user ? <Navigate to={`/${user.role.toLowerCase()}`} /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to={`/${user.role.toLowerCase()}`} /> : <Register />} />

          <Route path="/admin" element={
            <ProtectedRoute reqRole="Admin"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/mentor" element={
            <ProtectedRoute reqRole="Mentor"><MentorDashboard /></ProtectedRoute>
          } />
          <Route path="/student" element={
            <ProtectedRoute reqRole="Student"><StudentDashboard /></ProtectedRoute>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
