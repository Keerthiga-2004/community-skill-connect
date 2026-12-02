import { useState, useEffect, useRef } from 'react';
import { api } from '../services/api';

const timeAgo = (dateStr) => {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
};

const Navbar = ({ user, onSearch, onEmergency }) => {
  const [query, setQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showMsgs, setShowMsgs] = useState(false);
  const notifRef = useRef(null);
  const msgRef = useRef(null);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  useEffect(() => {
    let cancelled = false;
    const loadNotifications = async () => {
      try {
        let items = [];
        if (user?.role === 'user') {
          const { bookings } = await api.getMyBookings();
          items = (bookings || [])
            .filter(b => ['accepted', 'rejected', 'completed'].includes(b.status))
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
            .slice(0, 8)
            .map(b => ({
              id: b._id,
              icon: b.status === 'accepted' ? '✅' : b.status === 'rejected' ? '❌' : '🎉',
              text: `Your booking for "${b.skillName}" was ${b.status}`,
              time: b.updatedAt,
            }));
        } else if (user?.role === 'provider') {
          const { bookings } = await api.getBookingRequests();
          items = (bookings || [])
            .filter(b => b.status === 'pending')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 8)
            .map(b => ({
              id: b._id,
              icon: '📩',
              text: `New booking request from ${b.userName} for "${b.skillName}"`,
              time: b.createdAt,
            }));
        } else if (user?.role === 'admin') {
          const { issues } = await api.getIssues();
          items = (issues || [])
            .filter(i => i.status === 'open')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 8)
            .map(i => ({
              id: i._id,
              icon: '⚠️',
              text: `${i.userName} reported: ${i.type}`,
              time: i.createdAt,
            }));
        }
        if (!cancelled) setNotifications(items);
      } catch {
        if (!cancelled) setNotifications([]);
      }
    };
    if (user) loadNotifications();
    return () => { cancelled = true; };
  }, [user]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false);
      if (msgRef.current && !msgRef.current.contains(e.target)) setShowMsgs(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-left">
        {user?.role === 'user' && (
          <div className="navbar-search">
            <span className="navbar-search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search skills, providers, locations..."
              value={query}
              onChange={handleSearch}
            />
            {query && (
              <span style={{ cursor: 'pointer', color: 'var(--gray-400)', fontSize: '16px' }} onClick={() => { setQuery(''); onSearch(''); }}>✕</span>
            )}
          </div>
        )}
        {user?.role !== 'user' && (
          <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', fontWeight: '800', color: 'var(--gray-800)' }}>
            {user?.role === 'admin' ? '🛡️ Admin Dashboard' : '🔧 Provider Portal'}
          </div>
        )}
      </div>

      <div className="navbar-right">
        {user?.role === 'user' && (
          <button className="emergency-btn" onClick={onEmergency}>
            🚨 Emergency
          </button>
        )}

        <div style={{ position: 'relative' }} ref={notifRef}>
          <button className="icon-btn" title="Notifications" onClick={() => { setShowNotifs(v => !v); setShowMsgs(false); }}>
            🔔
            {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
          </button>
          {showNotifs && (
            <div style={{
              position: 'absolute', right: 0, top: '48px', width: '320px', maxHeight: '400px', overflowY: 'auto',
              background: 'white', borderRadius: '14px', boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
              border: '1px solid var(--gray-200)', zIndex: 100,
            }}>
              <div style={{ padding: '14px 16px', fontWeight: 700, borderBottom: '1px solid var(--gray-100)' }}>Notifications</div>
              {notifications.length === 0 ? (
                <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--gray-400)', fontSize: '13px' }}>No notifications yet</div>
              ) : notifications.map(n => (
                <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: '10px', fontSize: '13px' }}>
                  <span>{n.icon}</span>
                  <div>
                    <div style={{ color: 'var(--gray-700)' }}>{n.text}</div>
                    <div style={{ color: 'var(--gray-400)', fontSize: '11px', marginTop: '2px' }}>{timeAgo(n.time)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }} ref={msgRef}>
          <button className="icon-btn" title="Messages" onClick={() => { setShowMsgs(v => !v); setShowNotifs(false); }}>💬</button>
          {showMsgs && (
            <div style={{
              position: 'absolute', right: 0, top: '48px', width: '260px',
              background: 'white', borderRadius: '14px', boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
              border: '1px solid var(--gray-200)', zIndex: 100, padding: '18px 16px', textAlign: 'center',
            }}>
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>💬</div>
              <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>Direct messaging is coming soon</div>
              <div style={{ fontSize: '12px', color: 'var(--gray-500)' }}>For now, contact details are shared once a booking is accepted.</div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="navbar-avatar">
            <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} alt={user?.name} />
          </div>
          <div className="navbar-user-info">
            <span className="navbar-user-name">{user?.name}</span>
            <span className="navbar-user-role">{user?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
