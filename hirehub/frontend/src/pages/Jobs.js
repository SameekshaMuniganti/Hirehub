import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/axios';

const JOB_TYPES = ['full-time', 'part-time', 'internship', 'remote', 'contract'];
const CATEGORIES = ['Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'HR', 'Operations', 'Other'];

const typeColor = { 'full-time': '#dcfce7', 'part-time': '#dbeafe', 'internship': '#fef9c3', 'remote': '#f3e8ff', 'contract': '#ffe4e6' };
const typeText = { 'full-time': '#166534', 'part-time': '#1d4ed8', 'internship': '#854d0e', 'remote': '#7e22ce', 'contract': '#be123c' };

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.get('search') || '');
  const [type, setType] = useState(params.get('type') || '');
  const [category, setCategory] = useState(params.get('category') || '');

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ page, limit: 9 });
      if (search) q.set('search', search);
      if (type) q.set('type', type);
      if (category) q.set('category', category);
      const res = await api.get(`/jobs?${q}`);
      setJobs(res.data.jobs); setTotal(res.data.total); setPages(res.data.pages);
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [page, search, type, category]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleSearch = (e) => { e.preventDefault(); setPage(1); fetchJobs(); };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1e293b', marginBottom: 6 }}>Browse Jobs</h1>
        <p style={{ color: '#64748b' }}>{total} opportunities available</p>
      </div>

      {/* Filters */}
      <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: 24, marginBottom: 28, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: 2, minWidth: 200 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Search</label>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, company, keyword..."
              style={{ flex: 1, padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none' }}
              onFocus={e => e.target.style.borderColor = '#1a56db'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
            <button type="submit" style={{ padding: '10px 18px', background: '#1a56db', color: '#fff', border: 'none', borderRadius: 9, fontWeight: 600, fontSize: 14 }}>Search</button>
          </form>
        </div>
        <div style={{ minWidth: 160 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Job Type</label>
          <select value={type} onChange={e => { setType(e.target.value); setPage(1); }}
            style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', background: '#fff' }}>
            <option value="">All Types</option>
            {JOB_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
          </select>
        </div>
        <div style={{ minWidth: 160 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Category</label>
          <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}
            style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', background: '#fff' }}>
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {(type || category || search) && (
          <button onClick={() => { setSearch(''); setType(''); setCategory(''); setPage(1); }}
            style={{ padding: '10px 16px', background: '#f1f5f9', border: 'none', borderRadius: 9, color: '#64748b', fontWeight: 500, fontSize: 14, alignSelf: 'flex-end' }}>
            Clear Filters
          </button>
        )}
      </div>

      {/* Job Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#64748b' }}>Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#64748b' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>No jobs found</h3>
          <p>Try adjusting your filters or search terms</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
          {jobs.map(job => (
            <Link to={`/jobs/${job._id}`} key={job._id} style={{
              background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: 24,
              display: 'block', transition: 'all 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#1a56db'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(26,86,219,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#eff6ff,#dbeafe)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  🏢
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 20, background: typeColor[job.type] || '#f1f5f9', color: typeText[job.type] || '#374151' }}>
                  {job.type}
                </span>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: '#1e293b', marginBottom: 4, lineHeight: 1.3 }}>{job.title}</h3>
              <p style={{ color: '#1a56db', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>{job.company}</p>
              <p style={{ color: '#64748b', fontSize: 13, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span>📍</span> {job.location}
              </p>
              <p style={{ color: '#475569', fontSize: 14, lineHeight: 1.6, marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {job.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', background: '#f8fafc', padding: '3px 10px', borderRadius: 20 }}>{job.category}</span>
                <span style={{ fontSize: 12, color: '#94a3b8' }}>
                  {new Date(job.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
          {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)} style={{ width: 38, height: 38, borderRadius: 9, border: '1.5px solid', borderColor: p === page ? '#1a56db' : '#e2e8f0', background: p === page ? '#1a56db' : '#fff', color: p === page ? '#fff' : '#475569', fontWeight: 600, fontSize: 14 }}>{p}</button>
          ))}
        </div>
      )}
    </div>
  );
}
