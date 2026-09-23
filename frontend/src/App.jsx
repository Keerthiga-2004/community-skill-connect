import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import UserDashboard from './components/UserDashboard';
import ProviderDashboard from './components/ProviderDashboard';
import AdminDashboard from './components/AdminDashboard';
import Emergency from './components/Emergency';
import AISupport from './components/AISupport';
import BookingPage from './components/BookingPage';

function App() {
  const { user, loading, logout } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmergency, setShowEmergency] = useState(false);
  const [emergencyBooking, setEmergencyBooking] = useState(null);

  const handleEmergencyBook = (skill) => {
    setShowEmergency(false);
    setEmergencyBooking(skill);
  };

  const handleLogout = () => {
    logout();
    setActiveSection('dashboard');
    setSearchQuery('');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--gray-50)' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 16px' }} />
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--gray-500)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <div className="app-layout">
      <Sidebar
        role={user.role}
        activeSection={activeSection}
        onNavigate={setActiveSection}
        onLogout={handleLogout}
        user={user}
      />

      <div className="main-content">
        <Navbar
          user={user}
          onSearch={setSearchQuery}
          onEmergency={() => setShowEmergency(true)}
          onNavigate={setActiveSection}
        />

        {user.role === 'user' && (
          <UserDashboard user={user} searchQuery={searchQuery} activeSection={activeSection} onNavigate={setActiveSection} />
        )}
        {user.role === 'provider' && (
          <ProviderDashboard user={user} activeSection={activeSection} onNavigate={setActiveSection} />
        )}
        {user.role === 'admin' && (
          <AdminDashboard user={user} activeSection={activeSection} />
        )}
      </div>

      {showEmergency && (
        <Emergency onClose={() => setShowEmergency(false)} onBook={handleEmergencyBook} />
      )}

      {emergencyBooking && (
        <BookingPage
          skill={emergencyBooking}
          onClose={() => setEmergencyBooking(null)}
          onConfirm={() => setEmergencyBooking(null)}
        />
      )}

      {user.role === 'user' && <AISupport />}
    </div>
  );
}

export default App;
