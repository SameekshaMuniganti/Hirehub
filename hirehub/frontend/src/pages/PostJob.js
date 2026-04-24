import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CATEGORIES = ['Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'HR', 'Operations', 'Other'];
const TYPES = ['full-time', 'part-time', 'internship', 'remote', 'contract'];

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', company: '', location: '', type: 'full-time', category: 'Engineering', description: '', requirements: '', skills: '', salaryMin: '', salaryMax: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const payload = {
        ...form,
        requirements: form.requirements ? form.requirements.split('\n').filter(Boolean) : [],
        skills: form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
        salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
        salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
      };
      await api.post('/jobs', payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || err.response?.data?.message || 'Failed to post job.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: '#64748b', fontWeight: 500, fontSize: 14, marginBottom: 24, cursor: 'pointer' }}>← Back to Dashboard</button>
      <h1 style={{ fontSize: 30, fontWeight: 800, color: '#1e293b', marginBottom: 6 }}>Post a New Job</h1>
      <p style={{ color: '#64748b', marginBottom: 32 }}>Fill in the details to attract the best candidates</p>

      {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '14px 18px', borderRadius: 10, marginBottom: 20 }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: 32 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <F label="Job Title *" type="text" value={form.title} onChange={v => set('title', v)} placeholder="e.g. Senior React Developer" />
          <F label="Company Name *" type="text" value={form.company} onChange={v => set('company', v)} placeholder="Your company name" />
          <F label="Location *" type="text" value={form.location} onChange={v => set('location', v)} placeholder="e.g. Hyderabad / Remote" />
          <div>
            <label style={lStyle}>Job Type *</label>
            <select value={form.type} onChange={e => set('type', e.target.value)} style={selStyle}>
              {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label style={lStyle}>Category *</label>
            <select value={form.category} onChange={e => set('category', e.target.value)} style={selStyle}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div></div>
          <F label="Min Salary (₹)" type="number" value={form.salaryMin} onChange={v => set('salaryMin', v)} placeholder="e.g. 400000" required={false} />
          <F label="Max Salary (₹)" type="number" value={form.salaryMax} onChange={v => set('salaryMax', v)} placeholder="e.g. 800000" required={false} />
        </div>

        <div style={{ marginTop: 20, marginBottom: 20 }}>
          <label style={lStyle}>Job Description * (min 50 chars)</label>
          <textarea value={form.description} onChange={e => set('description', e.target.value)} required rows={6}
            placeholder="Describe the role, responsibilities, and what a typical day looks like..."
            style={{ width: '100%', padding: '12px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', resize: 'vertical', lineHeight: 1.7 }}
            onFocus={e => e.target.style.borderColor = '#1a56db'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={lStyle}>Requirements (one per line)</label>
          <textarea value={form.requirements} onChange={e => set('requirements', e.target.value)} rows={4}
            placeholder={"3+ years of React experience\nStrong understanding of REST APIs\nTeam player"}
            style={{ width: '100%', padding: '12px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', resize: 'vertical', lineHeight: 1.7 }}
            onFocus={e => e.target.style.borderColor = '#1a56db'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
        </div>

        <F label="Skills (comma-separated)" type="text" value={form.skills} onChange={v => set('skills', v)} placeholder="React, Node.js, MongoDB, REST APIs" required={false} />

        <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: loading ? '#93c5fd' : '#1a56db', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, marginTop: 16, boxShadow: '0 2px 8px rgba(26,86,219,0.2)' }}>
          {loading ? 'Posting...' : '🚀 Post Job'}
        </button>
      </form>
    </div>
  );
}

const lStyle = { display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 };
const selStyle = { width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', background: '#fff' };

function F({ label, type, value, onChange, placeholder, required = true }) {
  return (
    <div>
      <label style={lStyle}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required}
        style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none' }}
        onFocus={e => e.target.style.borderColor = '#1a56db'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
    </div>
  );
}
