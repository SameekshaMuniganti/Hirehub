import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <Link to={to} style={{
      color: isActive(to) ? '#1a56db' : '#475569',
      fontWeight: isActive(to) ? '600' : '500',
      fontSize: 15,
      padding: '6px 12px',
      borderRadius: 8,
      background: isActive(to) ? '#eff6ff' : 'transparent',
      transition: 'all 0.15s',
    }}>{label}</Link>
  );

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e2e8f0',
      position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#1a56db,#0ea5e9)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>H</div>
          <span style={{ fontWeight: 700, fontSize: 20, color: '#1e293b', letterSpacing: '-0.5px' }}>Hire<span style={{ color: '#1a56db' }}>Hub</span></span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {navLink('/jobs', 'Browse Jobs')}
          {user?.role === 'employer' && navLink('/dashboard', 'Dashboard')}
          {user?.role === 'employer' && navLink('/post-job', 'Post a Job')}
          {user?.role === 'seeker' && navLink('/my-applications', 'My Applications')}
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {user ? (
            <>
              <span style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>
                👋 {user.name.split(' ')[0]}
                <span style={{ marginLeft: 6, fontSize: 11, background: user.role === 'employer' ? '#fef3c7' : '#dcfce7', color: user.role === 'employer' ? '#92400e' : '#166534', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>
                  {user.role}
                </span>
              </span>
              <button onClick={handleLogout} style={{ padding: '8px 18px', background: 'transparent', border: '1.5px solid #e2e8f0', borderRadius: 8, color: '#64748b', fontWeight: 500, fontSize: 14, transition: 'all 0.15s' }}
                onMouseOver={e => { e.target.style.borderColor = '#1a56db'; e.target.style.color = '#1a56db'; }}
                onMouseOut={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.color = '#64748b'; }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ padding: '8px 18px', background: 'transparent', border: '1.5px solid #e2e8f0', borderRadius: 8, color: '#475569', fontWeight: 500, fontSize: 14 }}>Log In</Link>
              <Link to="/register" style={{ padding: '8px 18px', background: '#1a56db', border: '1.5px solid #1a56db', borderRadius: 8, color: '#fff', fontWeight: 600, fontSize: 14, boxShadow: '0 1px 3px rgba(26,86,219,0.3)' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
