const Sidebar = ({ role, activeSection, onNavigate, onLogout, user }) => {
  const navItems = {
    user: [
      { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
      { id: 'skills', label: 'Browse Skills', icon: '🔍' },
      { id: 'bookings', label: 'My Bookings', icon: '📅' },
      { id: 'emergency', label: 'Emergency', icon: '🚨' },
      { id: 'support', label: 'AI Support', icon: '🤖' },
      { id: 'report-issue', label: 'Report an Issue', icon: '⚠️' },
    ],
    provider: [
      { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
      { id: 'my-skills', label: 'My Skills', icon: '🛠️' },
      { id: 'add-skill', label: 'Add Skill', icon: '➕' },
      { id: 'requests', label: 'Booking Requests', icon: '📋' },
      { id: 'profile', label: 'My Profile', icon: '👤' },
      { id: 'report-issue', label: 'Report an Issue', icon: '⚠️' },
    ],
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
      { id: 'all-skills', label: 'All Skills', icon: '🛠️' },
      { id: 'users', label: 'Users', icon: '👥' },
      { id: 'providers', label: 'Providers', icon: '🔧' },
      { id: 'issues', label: 'Reported Issues', icon: '⚠️' },
    ],
  };

  const items = navItems[role] || navItems.user;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🔗</div>
        <div className="sidebar-logo-text">
          <div className="sidebar-logo-title">Skill Connect</div>
          <div className="sidebar-logo-sub">Community Platform</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">
          {role === 'admin' ? 'Admin Panel' : role === 'provider' ? 'Provider Portal' : 'User Panel'}
        </div>
        {items.map(item => (
          <div
            key={item.id}
            className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            <span className="sidebar-item-label">{item.label}</span>
            {item.count && <span className="sidebar-item-count">{item.count}</span>}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', marginBottom: '6px' }}>
          <img
            src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
            alt=""
            style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}
          />
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: 'white', fontFamily: 'var(--font-display)' }}>{user?.name}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'capitalize' }}>{role}</div>
          </div>
        </div>
        <div className="sidebar-logout" onClick={onLogout}>
          <span>🚪</span>
          <span>Sign Out</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
