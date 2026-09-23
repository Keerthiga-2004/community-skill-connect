import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Login.css';

const Login = () => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    if (!form.email || !form.password) return setError('Email and password are required.');
    if (mode === 'register' && !form.name) return setError('Name is required.');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password, role);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-branding">
          <div className="login-logo">
            <div className="login-logo-icon">🔗</div>
            <div>
              <div className="login-logo-text">Community Skill Connect</div>
              <div className="login-logo-sub">Your Local Service Marketplace</div>
            </div>
          </div>
          <h1 className="login-headline">
            Find trusted <span>local experts</span> near you
          </h1>
          <p className="login-desc">
            Connect with verified plumbers, tutors, bakers, electricians, and hundreds of other skilled professionals in your neighborhood — instantly.
          </p>
          <div className="login-services">
            {['🔧 Plumber', '📚 Tutor', '🎂 Baker', '⚡ Electrician', '🪚 Carpenter', '🧹 Cleaner', '❄️ AC Repair', '🧘 Trainer'].map(s => (
              <span key={s} className="login-service-tag">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-card-top">
            <h2 className="login-card-title">{mode === 'login' ? 'Welcome back!' : 'Create account'}</h2>
            <p className="login-card-sub">{mode === 'login' ? 'Sign in to continue' : 'Join thousands of users'}</p>
          </div>

          <div className="login-tabs">
            <button className={`login-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => { setMode('login'); setError(''); }}>Sign In</button>
            <button className={`login-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => { setMode('register'); setError(''); }}>Register</button>
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', marginBottom: '12px', fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" type="text" placeholder="Enter your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" placeholder="Enter your email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Enter your password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">I want to join as</label>
              <div className="role-selector">
                <div className={`role-option ${role === 'user' ? 'selected' : ''}`} onClick={() => setRole('user')}>
                  <span className="role-option-icon">👤</span>
                  <span className="role-option-label">User</span>
                  <span className="role-option-desc">Book services</span>
                </div>
                <div className={`role-option ${role === 'provider' ? 'selected' : ''}`} onClick={() => setRole('provider')}>
                  <span className="role-option-icon">🔧</span>
                  <span className="role-option-label">Provider</span>
                  <span className="role-option-desc">Offer services</span>
                </div>
              </div>
            </div>
          )}

          <button className="btn btn-primary btn-full btn-lg" onClick={handleSubmit} disabled={loading} style={{ marginTop: '8px' }}>
            {loading ? <span className="btn-spinner" /> : (mode === 'login' ? '🚀 Sign In' : '✨ Create Account')}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Login;
