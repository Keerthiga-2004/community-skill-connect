import { useState, useEffect } from 'react';
import { api } from '../services/api';

const AdminDashboard = ({ activeSection }) => {
  const [stats, setStats] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [issues, setIssues] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, usersData, issuesData, skillsData] = await Promise.all([
        api.getAdminStats(),
        api.getAllUsers(),
        api.getIssues(),
        api.getSkills(),
      ]);
      setStats(statsData);
      setAllUsers(usersData.users);
      setIssues(issuesData.issues);
      setSkills(skillsData.skills);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const resolveIssue = async (id) => {
    try {
      await api.updateIssue(id, 'resolved');
      setIssues(prev => prev.map(i => i._id === id ? { ...i, status: 'resolved' } : i));
      showToast('✅ Issue resolved!');
    } catch (err) { alert(err.message); }
  };

  const investigateIssue = async (id) => {
    try {
      await api.updateIssue(id, 'investigating');
      setIssues(prev => prev.map(i => i._id === id ? { ...i, status: 'investigating' } : i));
      showToast('🔍 Marked as investigating.');
    } catch (err) { alert(err.message); }
  };

  const suspendUser = async (id) => {
    if (!confirm('Suspend this user?')) return;
    try {
      await api.suspendUser(id);
      setAllUsers(prev => prev.map(u => u._id === id ? { ...u, isSuspended: true } : u));
      showToast('User suspended.');
    } catch (err) { alert(err.message); }
  };

  const activateUser = async (id) => {
    try {
      await api.activateUser(id);
      setAllUsers(prev => prev.map(u => u._id === id ? { ...u, isSuspended: false } : u));
      showToast('User activated.');
    } catch (err) { alert(err.message); }
  };

  const priorityColor = { high: 'danger', medium: 'warning', low: 'success' };
  const statusColor = { open: 'danger', investigating: 'warning', resolved: 'success' };

  const tab = activeSection === 'users' ? 'users' : activeSection === 'providers' ? 'providers'
    : activeSection === 'issues' ? 'issues' : activeSection === 'all-skills' ? 'skills' : activeTab;

  const users = allUsers.filter(u => u.role === 'user');
  const providers = allUsers.filter(u => u.role === 'provider');

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}><div className="spinner" /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">🛡️ Admin Dashboard</h1>
        <p className="page-subtitle">Platform overview and management</p>
      </div>

      <div className="stats-grid">
        {[
          { icon: '🛠️', value: stats?.totalSkills ?? 0, label: 'Total Skills', color: 'blue' },
          { icon: '👥', value: stats?.totalUsers ?? 0, label: 'Total Users', color: 'green' },
          { icon: '🔧', value: stats?.totalProviders ?? 0, label: 'Providers', color: 'orange' },
          { icon: '⚠️', value: stats?.openIssues ?? 0, label: 'Open Issues', color: 'purple' },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="admin-tab-bar">
        {[['overview', '📊 Overview'], ['skills', '🛠️ Skills'], ['users', '👥 Users'], ['providers', '🔧 Providers'], ['issues', '⚠️ Issues']].map(([id, label]) => (
          <button key={id} className={`admin-tab ${tab === id ? 'active' : ''}`} onClick={() => setActiveTab(id)}>{label}</button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '22px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--gray-200)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '16px', marginBottom: '16px', color: 'var(--gray-900)' }}>📊 Platform Stats</div>
              {[['Total Revenue', `₹${(stats?.revenue || 0).toLocaleString('en-IN')}`], ['Total Bookings', stats?.totalBookings ?? 0], ['Avg. Rating', '4.7 ⭐'], ['Success Rate', '96%'], ['Active Providers', stats?.totalProviders ?? 0]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '13px' }}>
                  <span style={{ color: 'var(--gray-500)', fontWeight: '600' }}>{k}</span>
                  <span style={{ color: 'var(--gray-900)', fontWeight: '700' }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '22px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--gray-200)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '16px', marginBottom: '16px', color: 'var(--gray-900)' }}>🔥 Top Services</div>
              {skills.slice(0, 5).map((s, i) => (
                <div key={s._id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', borderBottom: '1px solid var(--gray-100)' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '800', color: 'var(--gray-300)', fontSize: '18px', width: '24px' }}>#{i + 1}</span>
                  <img src={s.image} alt="" style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--gray-800)' }}>{s.skillName}</div>
                    <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>⭐ {s.rating} • {s.reviewsList?.length || 0} reviews</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '22px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--gray-200)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '16px', marginBottom: '16px', color: 'var(--gray-900)' }}>⚠️ Recent Issues</div>
            {issues.slice(0, 3).map(issue => (
              <div key={issue._id} style={{ display: 'flex', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--gray-100)', alignItems: 'center' }}>
                <span className={`chip chip-${priorityColor[issue.priority]}`}>{issue.priority}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--gray-800)' }}>{issue.type}</div>
                  <div style={{ fontSize: '12px', color: 'var(--gray-400)' }}>by {issue.userName} • {new Date(issue.createdAt).toLocaleDateString()}</div>
                </div>
                <span className={`chip chip-${statusColor[issue.status]}`}>{issue.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {tab === 'skills' && (
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Skill</th><th>Provider</th><th>Category</th><th>Location</th><th>Price</th><th>Rating</th><th>Status</th></tr></thead>
            <tbody>
              {skills.map(skill => (
                <tr key={skill._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={skill.image} alt="" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                      <span style={{ fontWeight: '700', color: 'var(--gray-800)' }}>{skill.skillName}</span>
                    </div>
                  </td>
                  <td>{skill.providerName}</td>
                  <td><span className="chip chip-primary">{skill.category}</span></td>
                  <td style={{ color: 'var(--gray-500)', fontSize: '13px' }}>📍 {skill.location}</td>
                  <td><span style={{ fontFamily: 'var(--font-display)', fontWeight: '800', color: 'var(--gray-900)' }}>₹{skill.price}</span></td>
                  <td>⭐ {skill.rating}</td>
                  <td><span className={`chip chip-${skill.emergency ? 'danger' : 'success'}`}>{skill.emergency ? '🚨 Emergency' : '✅ Active'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="table-container">
          <table className="table">
            <thead><tr><th>User</th><th>Email</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-light)' }} />
                      <span style={{ fontWeight: '700', color: 'var(--gray-800)' }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--gray-500)', fontSize: '13px' }}>{u.email}</td>
                  <td><span className={`chip chip-${u.isSuspended ? 'danger' : 'success'}`}>{u.isSuspended ? 'Suspended' : 'Active'}</span></td>
                  <td>
                    {u.isSuspended
                      ? <button className="btn btn-success btn-sm" onClick={() => activateUser(u._id)}>Activate</button>
                      : <button className="btn btn-danger btn-sm" onClick={() => suspendUser(u._id)}>Suspend</button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Providers */}
      {tab === 'providers' && (
        <div className="table-container">
          <table className="table">
            <thead><tr><th>Provider</th><th>Email</th><th>Location</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {providers.map(p => (
                <tr key={p._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={p.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.name}`} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary-light)' }} />
                      <span style={{ fontWeight: '700', color: 'var(--gray-800)' }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--gray-500)', fontSize: '13px' }}>{p.email}</td>
                  <td style={{ fontSize: '13px', color: 'var(--gray-500)' }}>📍 {p.location || 'Not set'}</td>
                  <td><span className={`chip chip-${p.isSuspended ? 'danger' : 'success'}`}>{p.isSuspended ? 'Suspended' : 'Verified ✓'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {p.isSuspended
                        ? <button className="btn btn-success btn-sm" onClick={() => activateUser(p._id)}>Activate</button>
                        : <button className="btn btn-danger btn-sm" onClick={() => suspendUser(p._id)}>Suspend</button>
                      }
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Issues */}
      {tab === 'issues' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {issues.map(issue => (
            <div key={issue._id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-sm)', border: `1px solid ${issue.status === 'open' ? '#fca5a5' : 'var(--gray-200)'}`, display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '15px', color: 'var(--gray-900)' }}>{issue.type}</span>
                  <span className={`chip chip-${priorityColor[issue.priority]}`}>{issue.priority} priority</span>
                  <span className={`chip chip-${statusColor[issue.status]}`}>{issue.status}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--gray-600)', marginBottom: '8px' }}>{issue.description}</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>👤 {issue.userName}</span>
                  <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📅 {new Date(issue.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              {issue.status !== 'resolved' && (
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  <button className="btn btn-success btn-sm" onClick={() => resolveIssue(issue._id)}>✅ Resolve</button>
                  {issue.status !== 'investigating' && <button className="btn btn-warning btn-sm" onClick={() => investigateIssue(issue._id)}>🔍 Investigate</button>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default AdminDashboard;
