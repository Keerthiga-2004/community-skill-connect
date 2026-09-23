import { useState, useEffect } from 'react';
import { api } from '../services/api';
import SkillCard from './SkillCard';
import AddSkill from './AddSkill';
import BookingRequests from './BookingRequests';
import ReportIssue from './ReportIssue';

const ProviderProfile = ({ user }) => (
  <div className="page-container">
    <div className="page-header">
      <h1 className="page-title">👤 My Profile</h1>
      <p className="page-subtitle">Your provider profile and statistics</p>
    </div>
    <div className="provider-profile-card">
      <div className="provider-profile-cover">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.1, fontSize: '80px' }}>🔧</div>
      </div>
      <div className="provider-profile-body">
        <div className="provider-avatar-large">
          <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} alt="" style={{ width: '100%', height: '100%' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '800', color: 'var(--gray-900)' }}>{user?.name}</h2>
            <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '14px' }}>Service Provider</p>
            <p style={{ color: 'var(--gray-500)', fontSize: '13px', marginTop: '4px' }}>📍 {user?.location || 'Location not set'}</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[['4.8', 'Rating'], ['124', 'Reviews'], ['89', 'Completed']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center', padding: '12px 20px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-200)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '800', color: 'var(--gray-900)' }}>{v}</div>
                <div style={{ fontSize: '11px', color: 'var(--gray-400)', fontWeight: '600' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '20px', padding: '16px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-200)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', marginBottom: '8px', color: 'var(--gray-700)' }}>About</div>
          <p style={{ fontSize: '14px', color: 'var(--gray-600)', lineHeight: '1.6' }}>{user?.description || 'Experienced service professional. Committed to quality work and customer satisfaction.'}</p>
        </div>
        <div style={{ marginTop: '14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[['📍', 'Location', user?.location || 'Not set'], ['🕐', 'Availability', user?.availability || 'Not set'], ['📞', 'Phone', user?.phone || 'Not set'], ['✉️', 'Email', user?.email]].map(([icon, label, val]) => (
            <div key={label} style={{ display: 'flex', gap: '10px', padding: '12px', background: 'var(--white)', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: '18px' }}>{icon}</span>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--gray-400)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--gray-700)', marginTop: '2px' }}>{val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ProviderDashboard = ({ user, activeSection, onNavigate }) => {
  const [mySkills, setMySkills] = useState([]);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [editSkill, setEditSkill] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const loadSkills = async () => {
    try {
      setLoading(true);
      const data = await api.getMySkills();
      setMySkills(data.skills);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const loadPending = async () => {
    try {
      const data = await api.getBookingRequests();
      setPendingCount(data.bookings.filter(b => b.status === 'pending').length);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadSkills(); loadPending(); }, []);

  const handleAddSkill = (skill) => {
    if (editSkill) {
      setMySkills(prev => prev.map(s => s._id === skill._id ? skill : s));
      showToast('✅ Skill updated!');
    } else {
      setMySkills(prev => [skill, ...prev]);
      showToast('✨ New skill added!');
    }
    setEditSkill(null);
  };

  const handleDeleteSkill = async (id) => {
    if (!confirm('Delete this skill?')) return;
    try {
      await api.deleteSkill(id);
      setMySkills(prev => prev.filter(s => s._id !== id));
      showToast('🗑️ Skill deleted.');
    } catch (err) { alert(err.message); }
  };

  const handleEditSkill = (skill) => { setEditSkill(skill); setShowAddSkill(true); };

  if (activeSection === 'requests') return <BookingRequests />;
  if (activeSection === 'profile') return <ProviderProfile user={user} />;
  if (activeSection === 'report-issue') return (
    <div className="page-container">
      <ReportIssue
        onClose={() => onNavigate('dashboard')}
        onReported={() => { onNavigate('dashboard'); showToast('✅ Issue reported! Our team will review it soon.'); }}
      />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
  if (activeSection === 'add-skill') return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">➕ Add New Skill</h1>
        <p className="page-subtitle">Create a new service listing</p>
      </div>
      <div style={{ maxWidth: '600px' }}>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: '28px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--gray-200)' }}>
          <AddSkill onAdd={handleAddSkill} editSkill={null} />
        </div>
      </div>
    </div>
  );

  if (activeSection === 'my-skills') return (
    <div className="page-container">
      <div className="section-header">
        <div><div className="page-title">🛠️ My Skills</div><div className="page-subtitle">{mySkills.length} active listings</div></div>
        <button className="btn btn-primary" onClick={() => setShowAddSkill(true)}>➕ Add Skill</button>
      </div>
      {loading ? <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><div className="spinner" /></div>
        : mySkills.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛠️</div>
            <div className="empty-state-title">No skills yet</div>
            <div className="empty-state-desc">Add your first skill to start receiving bookings</div>
            <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => setShowAddSkill(true)}>➕ Add Your First Skill</button>
          </div>
        ) : (
          <div className="skills-grid">
            {mySkills.map(skill => <SkillCard key={skill._id} skill={skill} isProvider onEdit={handleEditSkill} onDelete={handleDeleteSkill} onBook={() => { }} />)}
          </div>
        )}
      {showAddSkill && <AddSkill onAdd={handleAddSkill} onClose={() => { setShowAddSkill(false); setEditSkill(null); }} editSkill={editSkill} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );

  // Dashboard
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name}! 🔧</h1>
        <p className="page-subtitle">Manage your skills and bookings from one place</p>
      </div>
      <div className="stats-grid">
        {[
          { icon: '🛠️', value: mySkills.length, label: 'Active Skills', color: 'blue' },
          { icon: '⏳', value: pendingCount, label: 'Pending Requests', color: 'orange' },
          { icon: '⭐', value: '4.8', label: 'Your Rating', color: 'purple' },
          { icon: '✅', value: '89', label: 'Completed Jobs', color: 'green' },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div style={{ background: 'linear-gradient(135deg, #1a8fe3, #0dd3f5)', borderRadius: 'var(--radius-xl)', padding: '24px', marginBottom: '28px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', marginBottom: '6px' }}>🚀 Grow your business</h3>
          <p style={{ opacity: 0.85, fontSize: '14px' }}>Add more skills to attract more customers and increase your earnings</p>
        </div>
        <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '2px solid rgba(255,255,255,0.4)' }} onClick={() => setShowAddSkill(true)}>
          ➕ Add New Skill
        </button>
      </div>

      <div className="section-header">
        <div><div className="section-title">My Skills</div><div className="section-subtitle">{mySkills.length} active listings</div></div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowAddSkill(true)}>➕ Add Skill</button>
      </div>

      {loading ? <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}><div className="spinner" /></div>
        : <div className="skills-grid">
          {mySkills.map(skill => <SkillCard key={skill._id} skill={skill} isProvider onEdit={handleEditSkill} onDelete={handleDeleteSkill} onBook={() => { }} />)}
        </div>}

      {showAddSkill && <AddSkill onAdd={handleAddSkill} onClose={() => { setShowAddSkill(false); setEditSkill(null); }} editSkill={editSkill} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default ProviderDashboard;
