import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applicants, setApplicants] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [appsLoading, setAppsLoading] = useState(false);

  useEffect(() => {
    api.get('/jobs/employer/myjobs').then(res => setJobs(res.data)).finally(() => setLoading(false));
  }, []);

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this job?')) return;
    await api.delete(`/jobs/${id}`);
    setJobs(jobs.filter(j => j._id !== id));
  };

  const viewApplicants = async (job) => {
    setSelectedJob(job); setAppsLoading(true);
    const res = await api.get(`/applications/job/${job._id}`);
    setApplicants(res.data); setAppsLoading(false);
  };

  const updateStatus = async (appId, status) => {
    await api.put(`/applications/${appId}/status`, { status });
    setApplicants(apps => apps.map(a => a._id === appId ? { ...a, status } : a));
  };

  const statusColor = { pending: '#fef9c3', reviewed: '#dbeafe', shortlisted: '#dcfce7', rejected: '#fee2e2' };
  const statusText = { pending: '#854d0e', reviewed: '#1d4ed8', shortlisted: '#166534', rejected: '#dc2626' };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: '#1e293b' }}>Employer Dashboard</h1>
          <p style={{ color: '#64748b', marginTop: 4 }}>Welcome back, {user?.name} 👋</p>
        </div>
        <Link to="/post-job" style={{ padding: '12px 24px', background: '#1a56db', color: '#fff', borderRadius: 10, fontWeight: 700, fontSize: 15, boxShadow: '0 2px 8px rgba(26,86,219,0.25)' }}>
          + Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Active Jobs', value: jobs.filter(j => j.isActive).length, color: '#1a56db', bg: '#eff6ff' },
          { label: 'Total Jobs', value: jobs.length, color: '#059669', bg: '#ecfdf5' },
          { label: 'Total Applications', value: jobs.reduce((a, j) => a + j.applicationCount, 0), color: '#d97706', bg: '#fffbeb' },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, borderRadius: 14, padding: '24px 28px', border: `1.5px solid ${s.color}20` }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#64748b', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedJob ? '1fr 1fr' : '1fr', gap: 24 }}>
        {/* Jobs list */}
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Your Job Listings</h2>
          {loading ? <p style={{ color: '#64748b' }}>Loading...</p> : jobs.length === 0 ? (
            <div style={{ background: '#fff', border: '1.5px dashed #e2e8f0', borderRadius: 14, padding: 40, textAlign: 'center' }}>
              <p style={{ color: '#64748b', marginBottom: 16 }}>No jobs posted yet</p>
              <Link to="/post-job" style={{ color: '#1a56db', fontWeight: 700 }}>Post your first job →</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {jobs.map(job => (
                <div key={job._id} style={{ background: '#fff', border: `1.5px solid ${selectedJob?._id === job._id ? '#1a56db' : '#e2e8f0'}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontWeight: 700, fontSize: 16, color: '#1e293b', marginBottom: 4 }}>{job.title}</h3>
                      <p style={{ fontSize: 13, color: '#64748b', marginBottom: 10 }}>
                        {job.location} • {job.type} • {job.applicationCount} applications
                      </p>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: job.isActive ? '#dcfce7' : '#fee2e2', color: job.isActive ? '#166534' : '#dc2626', marginLeft: 10, whiteSpace: 'nowrap' }}>
                      {job.isActive ? 'Active' : 'Closed'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button onClick={() => viewApplicants(job)} style={{ padding: '7px 14px', background: '#eff6ff', border: 'none', borderRadius: 8, color: '#1a56db', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                      View Applicants ({job.applicationCount})
                    </button>
                    <Link to={`/jobs/${job._id}`} style={{ padding: '7px 14px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, color: '#475569', fontWeight: 600, fontSize: 13 }}>Preview</Link>
                    <button onClick={() => deleteJob(job._id)} style={{ padding: '7px 14px', background: '#fef2f2', border: 'none', borderRadius: 8, color: '#ef4444', fontWeight: 600, fontSize: 13, cursor: 'pointer', marginLeft: 'auto' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Applicants panel */}
        {selectedJob && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b' }}>Applicants for "{selectedJob.title}"</h2>
              <button onClick={() => { setSelectedJob(null); setApplicants(null); }} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 18 }}>×</button>
            </div>
            {appsLoading ? <p style={{ color: '#64748b' }}>Loading applicants...</p> :
              applicants?.length === 0 ? <p style={{ color: '#64748b', padding: 30, textAlign: 'center', background: '#fff', borderRadius: 14, border: '1.5px solid #e2e8f0' }}>No applications yet</p> :
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {applicants?.map(app => (
                    <div key={app._id} style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: 20 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div>
                          <p style={{ fontWeight: 700, color: '#1e293b' }}>{app.applicant.name}</p>
                          <p style={{ fontSize: 13, color: '#64748b' }}>{app.applicant.email}</p>
                        </div>
                        <select value={app.status} onChange={e => updateStatus(app._id, e.target.value)}
                          style={{ padding: '5px 12px', borderRadius: 8, border: '1.5px solid #e2e8f0', fontWeight: 600, fontSize: 13, background: statusColor[app.status], color: statusText[app.status] }}>
                          {['pending', 'reviewed', 'shortlisted', 'rejected'].map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                      </div>
                      {app.applicant.skills?.length > 0 && (
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                          {app.applicant.skills.map((s, i) => <span key={i} style={{ background: '#eff6ff', color: '#1d4ed8', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{s}</span>)}
                        </div>
                      )}
                      <details>
                        <summary style={{ cursor: 'pointer', fontSize: 13, color: '#64748b', fontWeight: 600 }}>Cover Letter</summary>
                        <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.7, marginTop: 8, padding: '10px', background: '#f8fafc', borderRadius: 8 }}>{app.coverLetter}</p>
                      </details>
                    </div>
                  ))}
                </div>
            }
          </div>
        )}
      </div>
    </div>
  );
}
