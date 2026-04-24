import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const statusColor = { pending: '#fef9c3', reviewed: '#dbeafe', shortlisted: '#dcfce7', rejected: '#fee2e2' };
const statusText = { pending: '#854d0e', reviewed: '#1d4ed8', shortlisted: '#166534', rejected: '#dc2626' };
const statusIcon = { pending: '⏳', reviewed: '👀', shortlisted: '⭐', rejected: '❌' };

export default function MyApplications() {
  const { user } = useAuth();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my').then(res => setApps(res.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: 30, fontWeight: 800, color: '#1e293b', marginBottom: 6 }}>My Applications</h1>
      <p style={{ color: '#64748b', marginBottom: 32 }}>Track all your job applications</p>

      {/* Status summary */}
      {apps.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 28 }}>
          {['pending', 'reviewed', 'shortlisted', 'rejected'].map(s => (
            <div key={s} style={{ background: statusColor[s], borderRadius: 12, padding: '16px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{statusIcon[s]}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: statusText[s] }}>{apps.filter(a => a.status === s).length}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: statusText[s] }}>{s.charAt(0).toUpperCase() + s.slice(1)}</div>
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#64748b' }}>Loading...</div>
      ) : apps.length === 0 ? (
        <div style={{ background: '#fff', border: '1.5px dashed #e2e8f0', borderRadius: 16, padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: '#1e293b', marginBottom: 8 }}>No applications yet</h3>
          <p style={{ color: '#64748b', marginBottom: 24 }}>Start applying to jobs to track your progress here</p>
          <Link to="/jobs" style={{ padding: '12px 28px', background: '#1a56db', color: '#fff', borderRadius: 10, fontWeight: 700, fontSize: 15 }}>Browse Jobs</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {apps.map(app => (
            <div key={app._id} style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <Link to={`/jobs/${app.job._id}`}>
                  <h3 style={{ fontWeight: 700, fontSize: 18, color: '#1e293b', marginBottom: 4, cursor: 'pointer' }}
                    onMouseOver={e => e.target.style.color = '#1a56db'} onMouseOut={e => e.target.style.color = '#1e293b'}>
                    {app.job.title}
                  </h3>
                </Link>
                <p style={{ color: '#1a56db', fontWeight: 600, marginBottom: 6 }}>{app.job.company}</p>
                <p style={{ fontSize: 13, color: '#64748b' }}>
                  📍 {app.job.location} &nbsp;•&nbsp; 🗓️ Applied {new Date(app.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              </div>
              <div style={{ textAlign: 'right', marginLeft: 20 }}>
                <span style={{ padding: '7px 18px', borderRadius: 20, background: statusColor[app.status], color: statusText[app.status], fontWeight: 700, fontSize: 14 }}>
                  {statusIcon[app.status]} {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
