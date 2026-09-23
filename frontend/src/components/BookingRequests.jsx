import { useState, useEffect } from 'react';
import { api } from '../services/api';

const BookingRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const load = async () => {
    try {
      setLoading(true);
      const data = await api.getBookingRequests();
      setRequests(data.bookings);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.updateBookingStatus(id, status);
      setRequests(prev => prev.map(r => r._id === id ? { ...r, status } : r));
      showToast(status === 'accepted' ? '✅ Booking accepted!' : '✕ Booking rejected.');
    } catch (err) { alert(err.message); }
  };

  const statusColors = { pending: 'warning', accepted: 'success', rejected: 'danger', completed: 'success', cancelled: 'danger' };

  const emergencyReqs = requests.filter(r => r.emergency);
  const normalReqs = requests.filter(r => !r.emergency);

  const RequestCard = ({ req }) => (
    <div className={`booking-request-card ${req.emergency ? 'emergency' : ''}`} style={{ marginBottom: '10px' }}>
      <img src={req.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${req.userName}`} alt="" style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--primary-light)', flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '14px', color: 'var(--gray-900)' }}>{req.userName}</span>
          {req.emergency && <span className="chip chip-danger" style={{ fontSize: '11px' }}>🚨 Emergency</span>}
          <span className={`chip chip-${statusColors[req.status] || 'primary'}`} style={{ marginLeft: 'auto', fontSize: '11px' }}>{req.status}</span>
        </div>
        <div style={{ fontSize: '13px', color: 'var(--gray-600)', marginBottom: '3px' }}>🛠️ {req.skillName}</div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📅 {req.date}</span>
          <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>🕐 {req.time}</span>
          <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📍 {req.address}</span>
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--gray-700)' }}>₹{req.amount}</span>
        </div>
      </div>
      {req.status === 'pending' && (
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <button className="btn btn-success btn-sm" onClick={() => updateStatus(req._id, 'accepted')}>✅ Accept</button>
          <button className="btn btn-danger btn-sm" onClick={() => updateStatus(req._id, 'rejected')}>✕ Reject</button>
        </div>
      )}
      {req.status !== 'pending' && (
        <div style={{ flexShrink: 0 }}>
          <span style={{ fontSize: '13px', color: req.status === 'accepted' ? 'var(--success)' : 'var(--danger)', fontWeight: '700' }}>
            {req.status === 'accepted' ? '✅ Accepted' : req.status === 'rejected' ? '✕ Rejected' : req.status}
          </span>
        </div>
      )}
    </div>
  );

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}><div className="spinner" /></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">📋 Booking Requests</h1>
        <p className="page-subtitle">Manage incoming service requests from customers</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: '24px' }}>
        {[
          { label: 'Total Requests', value: requests.length, icon: '📋', color: 'blue' },
          { label: 'Pending', value: requests.filter(r => r.status === 'pending').length, icon: '⏳', color: 'orange' },
          { label: 'Accepted', value: requests.filter(r => r.status === 'accepted').length, icon: '✅', color: 'green' },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
          </div>
        ))}
      </div>

      {emergencyReqs.length > 0 && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', padding: '12px 16px', background: '#fff5f5', borderRadius: 'var(--radius-md)', border: '2px solid #fca5a5' }}>
            <span style={{ fontSize: '20px' }}>🚨</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: '700', color: '#b91c1c', fontSize: '15px' }}>Emergency Requests ({emergencyReqs.length})</span>
          </div>
          {emergencyReqs.map(r => <RequestCard key={r._id} req={r} />)}
          <div style={{ height: '20px' }} />
        </>
      )}

      <div className="section-header"><div className="section-title">All Requests</div></div>
      {normalReqs.length === 0 && emergencyReqs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No requests yet</div>
          <div className="empty-state-desc">Booking requests will appear here</div>
        </div>
      ) : normalReqs.map(r => <RequestCard key={r._id} req={r} />)}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
};

export default BookingRequests;
