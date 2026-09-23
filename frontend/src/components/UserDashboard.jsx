import { useState, useEffect } from 'react';
import { api } from '../services/api';
import SkillCard from './SkillCard';
import BookingPage from './BookingPage';
import ReportIssue from './ReportIssue';

const categories = ['All', 'Plumber', 'Tutor', 'Baker', 'Electrician', 'Carpenter', 'Cleaner', 'AC Technician', 'Trainer'];

const UserDashboard = ({ user, searchQuery, activeSection, onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [skills, setSkills] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bookingSkill, setBookingSkill] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const loadSkills = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchQuery) params.q = searchQuery;
      if (activeFilter !== 'All') params.category = activeFilter.toLowerCase().replace(' ', '-');
      const data = await api.getSkills(params);
      setSkills(data.skills);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await api.getMyBookings();
      setBookings(data.bookings);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadSkills(); }, [searchQuery, activeFilter]);
  useEffect(() => { if (activeSection === 'bookings') loadBookings(); }, [activeSection]);

  const handleConfirmBooking = () => {
    showToast('🎉 Booking confirmed successfully!');
    loadBookings();
  };

  const handleSkillUpdated = (updated) => {
    setSkills(prev => prev.map(s => s._id === updated._id ? updated : s));
  };

  // Report an Issue section
  if (activeSection === 'report-issue') {
    return (
      <div className="page-container">
        <ReportIssue
          onClose={() => onNavigate('dashboard')}
          onReported={() => { onNavigate('dashboard'); showToast('✅ Issue reported! Our team will review it soon.'); }}
        />
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  // My Bookings section
  if (activeSection === 'bookings') {
    const statusColor = { pending: 'warning', accepted: 'success', rejected: 'danger', completed: 'success', cancelled: 'danger' };
    return (
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">📅 My Bookings</h1>
          <p className="page-subtitle">Track all your service bookings</p>
        </div>
        {bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-title">No bookings yet</div>
            <div className="empty-state-desc">Book a service to get started</div>
            <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => onNavigate('dashboard')}>Browse Services</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {bookings.map(b => (
              <div key={b._id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--gray-200)', display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '15px', color: 'var(--gray-900)' }}>{b.skillName}</span>
                    {b.emergency && <span className="chip chip-danger">🚨 Emergency</span>}
                    <span className={`chip chip-${statusColor[b.status] || 'primary'}`} style={{ marginLeft: 'auto' }}>{b.status}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--gray-600)', marginBottom: '4px' }}>👨‍🔧 {b.providerName}</div>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📅 {b.date}</span>
                    <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>🕐 {b.time}</span>
                    <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📍 {b.address}</span>
                    <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>💳 {b.payment}</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--gray-800)' }}>₹{b.amount}</span>
                  </div>
                </div>
                {b.status === 'pending' && (
                  <button className="btn btn-danger btn-sm" onClick={async () => {
                    await api.updateBookingStatus(b._id, 'cancelled');
                    loadBookings();
                    showToast('Booking cancelled.');
                  }}>Cancel</button>
                )}
              </div>
            ))}
          </div>
        )}
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  // Main dashboard / browse
  const emergencyCount = skills.filter(s => s.emergency).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Welcome back, {user.name}! 👋</h1>
        <p className="page-subtitle">Discover and book trusted local service providers</p>
      </div>

      <div className="stats-grid">
        {[
          { icon: '🛠️', value: skills.length, label: 'Services Available', color: 'blue' },
          { icon: '📅', value: bookings.length, label: 'My Bookings', color: 'green' },
          { icon: '⭐', value: '4.8', label: 'Avg. Rating', color: 'orange' },
          { icon: '🚨', value: emergencyCount, label: 'Emergency Ready', color: 'purple' },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="filter-bar">
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--gray-500)', fontFamily: 'var(--font-display)' }}>Filter:</span>
        {categories.map(cat => (
          <button key={cat} className={`filter-chip ${activeFilter === cat ? 'active' : ''}`} onClick={() => setActiveFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="section-header">
        <div>
          <div className="section-title">
            {searchQuery ? `Results for "${searchQuery}"` : `${activeFilter === 'All' ? 'All Services' : activeFilter}`}
          </div>
          <div className="section-subtitle">{skills.length} service{skills.length !== 1 ? 's' : ''} available</div>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <div className="spinner" />
        </div>
      ) : skills.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">No services found</div>
          <div className="empty-state-desc">Try a different search term or category</div>
        </div>
      ) : (
        <div className="skills-grid">
          {skills.map(skill => (
            <SkillCard key={skill._id} skill={skill} onBook={setBookingSkill} onSkillUpdated={handleSkillUpdated} />
          ))}
        </div>
      )}

      {bookingSkill && (
        <BookingPage skill={bookingSkill} onClose={() => setBookingSkill(null)} onConfirm={handleConfirmBooking} />
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default UserDashboard;
