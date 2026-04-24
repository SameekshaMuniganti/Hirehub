import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: params.get('role') || 'seeker', company: '', skills: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const payload = { ...form, skills: form.skills ? form.skills.split(',').map(s => s.trim()) : [] };
      const user = await register(payload);
      navigate(user.role === 'employer' ? '/dashboard' : '/jobs');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: '40px 36px', width: '100%', maxWidth: 460, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1e293b' }}>Create your account</h1>
          <p style={{ color: '#64748b', marginTop: 6 }}>Join HireHub today</p>
        </div>

        {/* Role Toggle */}
        <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {['seeker', 'employer'].map(r => (
            <button key={r} type="button" onClick={() => set('role', r)} style={{ flex: 1, padding: '9px', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 14, background: form.role === r ? '#fff' : 'transparent', color: form.role === r ? '#1a56db' : '#64748b', boxShadow: form.role === r ? '0 1px 4px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.15s' }}>
              {r === 'seeker' ? '🔍 Job Seeker' : '🏢 Employer'}
            </button>
          ))}
        </div>

        {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: 14 }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <F label="Full name" type="text" value={form.name} onChange={v => set('name', v)} placeholder="Sameeksha Muniganti" />
          <F label="Email address" type="email" value={form.email} onChange={v => set('email', v)} placeholder="you@example.com" />
          <F label="Password" type="password" value={form.password} onChange={v => set('password', v)} placeholder="Min 6 characters" />
          {form.role === 'employer' && <F label="Company name" type="text" value={form.company} onChange={v => set('company', v)} placeholder="Acme Corp" required={false} />}
          {form.role === 'seeker' && <F label="Skills (comma-separated)" type="text" value={form.skills} onChange={v => set('skills', v)} placeholder="React, Node.js, Python" required={false} />}

          <button type="submit" disabled={loading} style={{ width: '100%', padding: 13, background: loading ? '#93c5fd' : '#1a56db', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, marginTop: 8, transition: 'background 0.15s' }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, color: '#64748b', fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: '#1a56db', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function F({ label, type, value, onChange, placeholder, required = true }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required}
        style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 15, outline: 'none' }}
        onFocus={e => e.target.style.borderColor = '#1a56db'}
        onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
    </div>
  );
}
