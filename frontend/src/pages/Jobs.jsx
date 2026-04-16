import { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';
import JobCard from '../components/JobCard';
import { Search } from 'lucide-react';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [role, setRole] = useState('');
  const [searchRole, setSearchRole] = useState('');
  const [loading, setLoading] = useState(true);

  const fetch = async (r) => {
    setLoading(true);
    try {
      const res = await jobsAPI.get(r || undefined);
      setJobs(res.data.jobs || []);
      setRole(res.data.role || '');
      if (!r) setSearchRole(res.data.role || '');
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, []);
  const handleSearch = (e) => { e.preventDefault(); if (searchRole.trim()) fetch(searchRole.trim()); };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div className="animate-fade-in" style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Job Recommendations</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{role ? `Showing results for "${role}"` : 'Real-time job listings matched to your profile'}</p>
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" value={searchRole} onChange={(e) => setSearchRole(e.target.value)}
              placeholder="Search for a role..." className="input-field" style={{ paddingLeft: 36 }} />
          </div>
          <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Search</button>
        </form>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="typing-indicator"><span/><span/><span/></div></div>
        ) : jobs.length === 0 ? (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Search size={26} color="var(--accent)" strokeWidth={1.8} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>No jobs found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Try a different search term or set your target role in the chat.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
            {jobs.map((j, i) => <JobCard key={i} job={j} />)}
          </div>
        )}
      </div>
    </div>
  );
}
