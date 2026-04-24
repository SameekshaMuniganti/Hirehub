import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const typeColor = { 'full-time': '#dcfce7', 'part-time': '#dbeafe', 'internship': '#fef9c3', 'remote': '#f3e8ff', 'contract': '#ffe4e6' };
const typeText = { 'full-time': '#166534', 'part-time': '#1d4ed8', 'internship': '#854d0e', 'remote': '#7e22ce', 'contract': '#be123c' };

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.get(`/jobs/${id}`).then(res => setJob(res.data)).catch(() => navigate('/jobs')).finally(() => setLoading(false));
  }, [id, navigate]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setApplying(true); setError('');
    try {
      await api.post(`/applications/${id}`, { coverLetter });
      setApplied(true); setShowForm(false); setSuccess('Application submitted successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed.');
    } finally { setApplying(false); }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: 80, color: '#64748b' }}>Loading...</div>;
  if (!job) return null;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => navigate('/jobs')} style={{ background: 'none', border: 'none', color: '#64748b', fontWeight: 500, fontSize: 14, marginBottom: 24, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
        ← Back to Jobs
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24 }}>
        {/* Main */}
        <div>
          <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: 32, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1e293b', marginBottom: 6 }}>{job.title}</h1>
                <p style={{ color: '#1a56db', fontWeight: 600, fontSize: 18 }}>{job.company}</p>
              </div>
              <span style={{ padding: '6px 14px', borderRadius: 20, background: typeColor[job.type], color: typeText[job.type], fontWeight: 600, fontSize: 13 }}>{job.type}</span>
            </div>

            <div style={{ display: 'flex', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
              <Info icon="📍" text={job.location} />
              <Info icon="🏷️" text={job.category} />
              {job.salaryMin && <Info icon="💰" text={`₹${job.salaryMin.toLocaleString()} - ₹${job.salaryMax?.toLocaleString()}`} />}
              <Info icon="📅" text={new Date(job.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14, color: '#1e293b' }}>Job Description</h2>
              <p style={{ color: '#475569', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{job.description}</p>
            </div>

            {job.requirements?.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14, color: '#1e293b' }}>Requirements</h2>
                <ul style={{ paddingLeft: 20 }}>
                  {job.requirements.map((r, i) => <li key={i} style={{ color: '#475569', marginBottom: 8, lineHeight: 1.6 }}>{r}</li>)}
                </ul>
              </div>
            )}

            {job.skills?.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: '#1e293b' }}>Skills Required</h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {job.skills.map((s, i) => <span key={i} style={{ background: '#eff6ff', color: '#1d4ed8', padding: '5px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{s}</span>)}
                </div>
              </div>
            )}
          </div>

          {/* Apply Form */}
          {success && <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#166534', padding: '14px 20px', borderRadius: 10, marginBottom: 16, fontWeight: 600 }}>✅ {success}</div>}
          {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '14px 20px', borderRadius: 10, marginBottom: 16 }}>{error}</div>}

          {showForm && (
            <div style={{ background: '#fff', border: '1.5px solid #1a56db', borderRadius: 16, padding: 28 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 16, color: '#1e293b' }}>Apply for {job.title}</h3>
              <form onSubmit={handleApply}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 8, color: '#374151' }}>Cover Letter</label>
                <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)} required rows={6}
                  placeholder="Tell the employer why you're a great fit for this role..."
                  style={{ width: '100%', padding: '12px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', resize: 'vertical', lineHeight: 1.6 }}
                  onFocus={e => e.target.style.borderColor = '#1a56db'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                  <button type="submit" disabled={applying} style={{ padding: '11px 24px', background: '#1a56db', color: '#fff', border: 'none', borderRadius: 9, fontWeight: 700, fontSize: 15 }}>
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} style={{ padding: '11px 20px', background: '#f1f5f9', border: 'none', borderRadius: 9, fontWeight: 600, color: '#64748b' }}>Cancel</button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: 24, marginBottom: 16 }}>
            {!applied && !showForm && user?.role === 'seeker' && (
              <button onClick={() => setShowForm(true)} style={{ width: '100%', padding: '13px', background: '#1a56db', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, marginBottom: 14, boxShadow: '0 2px 8px rgba(26,86,219,0.25)' }}>
                Apply Now
              </button>
            )}
            {!user && (
              <button onClick={() => navigate('/login')} style={{ width: '100%', padding: '13px', background: '#1a56db', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 16, marginBottom: 14 }}>
                Login to Apply
              </button>
            )}
            {applied && <div style={{ background: '#dcfce7', color: '#166534', padding: '12px', borderRadius: 9, fontWeight: 600, textAlign: 'center', marginBottom: 14 }}>✅ Applied!</div>}

            <div style={{ fontSize: 13, color: '#64748b' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #f1f5f9', marginBottom: 10 }}>
                <span>Applications</span><strong style={{ color: '#1e293b' }}>{job.applicationCount}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Status</span><strong style={{ color: job.isActive ? '#10b981' : '#ef4444' }}>{job.isActive ? 'Open' : 'Closed'}</strong>
              </div>
            </div>
          </div>

          {job.postedBy && (
            <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: 24 }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, color: '#1e293b' }}>About the Company</h3>
              <p style={{ fontWeight: 700, color: '#1a56db', marginBottom: 8 }}>{job.postedBy.company || job.postedBy.name}</p>
              {job.postedBy.companyDescription && <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.7 }}>{job.postedBy.companyDescription}</p>}
              {job.postedBy.website && <a href={job.postedBy.website} target="_blank" rel="noreferrer" style={{ color: '#1a56db', fontSize: 13, fontWeight: 600, display: 'block', marginTop: 10 }}>🌐 Visit Website</a>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Info({ icon, text }) {
  return <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#475569', background: '#f8fafc', padding: '6px 12px', borderRadius: 8, fontWeight: 500 }}>{icon} {text}</span>;
}
