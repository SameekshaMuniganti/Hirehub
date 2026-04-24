import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const stats = [
  { label: 'Active Jobs', value: '500+' },
  { label: 'Companies Hiring', value: '120+' },
  { label: 'Job Categories', value: '8' },
  { label: 'Successful Hires', value: '1000+' },
];

const categories = [
  { name: 'Engineering', icon: '⚙️', count: '120+ jobs' },
  { name: 'Design', icon: '🎨', count: '45+ jobs' },
  { name: 'Marketing', icon: '📣', count: '60+ jobs' },
  { name: 'Sales', icon: '💼', count: '80+ jobs' },
  { name: 'Finance', icon: '💰', count: '35+ jobs' },
  { name: 'Operations', icon: '🔧', count: '50+ jobs' },
  { name: 'HR', icon: '🤝', count: '25+ jobs' },
  { name: 'Other', icon: '🌐', count: '90+ jobs' },
];

export default function Home() {
  const { user } = useAuth();
  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1a56db 50%, #0ea5e9 100%)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: 20, letterSpacing: '-1px' }}>
            Find Your Dream Job <br /><span style={{ color: '#bfdbfe' }}>or Hire Top Talent</span>
          </h1>
          <p style={{ fontSize: 18, color: '#bfdbfe', marginBottom: 40, lineHeight: 1.7 }}>
            Connect with the best companies and candidates. Your next career move starts here.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/jobs" style={{ padding: '14px 32px', background: '#fff', color: '#1a56db', borderRadius: 10, fontWeight: 700, fontSize: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.15)', transition: 'transform 0.15s' }}>
              🔍 Browse Jobs
            </Link>
            {!user && (
              <Link to="/register" style={{ padding: '14px 32px', background: 'rgba(255,255,255,0.15)', color: '#fff', borderRadius: 10, fontWeight: 700, fontSize: 16, border: '1.5px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)' }}>
                Get Started Free →
              </Link>
            )}
            {user?.role === 'employer' && (
              <Link to="/post-job" style={{ padding: '14px 32px', background: 'rgba(255,255,255,0.15)', color: '#fff', borderRadius: 10, fontWeight: 700, fontSize: 16, border: '1.5px solid rgba(255,255,255,0.3)' }}>
                + Post a Job
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#fff', padding: '40px 24px', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#1a56db' }}>{s.value}</div>
              <div style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '64px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, textAlign: 'center', marginBottom: 8, color: '#1e293b' }}>Explore by Category</h2>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: 40 }}>Find opportunities in your field</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {categories.map(cat => (
            <Link to={`/jobs?category=${cat.name}`} key={cat.name} style={{
              background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: '24px 20px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center',
              transition: 'all 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#1a56db'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(26,86,219,0.1)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; }}>
              <span style={{ fontSize: 32 }}>{cat.icon}</span>
              <span style={{ fontWeight: 600, color: '#1e293b' }}>{cat.name}</span>
              <span style={{ fontSize: 13, color: '#64748b' }}>{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section style={{ background: '#eff6ff', padding: '64px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, color: '#1e293b', marginBottom: 12 }}>Ready to take the next step?</h2>
          <p style={{ color: '#475569', marginBottom: 32, fontSize: 16 }}>Join thousands of job seekers and employers already using HireHub.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
            <Link to="/register?role=seeker" style={{ padding: '12px 28px', background: '#1a56db', color: '#fff', borderRadius: 10, fontWeight: 700, fontSize: 15 }}>I'm Looking for a Job</Link>
            <Link to="/register?role=employer" style={{ padding: '12px 28px', background: '#fff', color: '#1a56db', borderRadius: 10, fontWeight: 700, fontSize: 15, border: '1.5px solid #1a56db' }}>I'm Hiring</Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{ background: '#1e293b', color: '#94a3b8', textAlign: 'center', padding: '24px', fontSize: 14 }}>
        © 2025 HireHub — Built with MERN Stack
      </footer>
    </div>
  );
}
