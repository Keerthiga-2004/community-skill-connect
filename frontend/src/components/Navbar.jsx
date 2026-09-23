import { useState } from 'react';

const Navbar = ({ user, onSearch, onEmergency }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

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
        <button className="icon-btn" title="Notifications">
          🔔
          <span className="badge">3</span>
        </button>
        <button className="icon-btn" title="Messages">💬</button>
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
