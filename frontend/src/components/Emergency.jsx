import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Emergency = ({ onClose, onBook }) => {
  const [skills, setSkills] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [calling, setCalling] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSkills({ emergency: 'true' })
      .then(data => setSkills(data.skills))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['all', ...new Set(skills.map(s => s.category))];
  const filtered = selectedCategory === 'all' ? skills : skills.filter(s => s.category === selectedCategory);

  const handleCall = (skill) => {
    setCalling(skill._id);
    setTimeout(() => setCalling(null), 2000);
  };

  return (
    <div className="emergency-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="emergency-modal">
        <div className="emergency-header">
          <div className="emergency-title">
            🚨 Emergency Services
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '3px 12px', borderRadius: '20px', fontSize: '14px' }}>
              {skills.length} Available Now
            </span>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', width: '34px', height: '34px', borderRadius: '50%', cursor: 'pointer', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>

        <div style={{ padding: '20px 24px' }}>
          <div style={{ background: '#fff5f5', border: '1px solid #fca5a5', borderRadius: 'var(--radius-md)', padding: '14px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>⚡</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', color: '#b91c1c', fontSize: '15px' }}>Fast Response Guaranteed</div>
              <div style={{ fontSize: '13px', color: '#ef4444' }}>Emergency providers typically arrive within 30-60 minutes</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}>
                {cat === 'all' ? 'All Services' : cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filtered.map(skill => (
                <div key={skill._id} style={{ background: 'white', border: '2px solid #fca5a5', borderRadius: 'var(--radius-lg)', padding: '16px', display: 'flex', gap: '14px', alignItems: 'center', boxShadow: '0 4px 12px rgba(239,68,68,0.1)' }}>
                  <img src={skill.image} alt="" style={{ width: '70px', height: '70px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '15px', color: 'var(--gray-900)' }}>{skill.skillName}</div>
                    <div style={{ fontSize: '13px', color: 'var(--gray-500)', margin: '3px 0' }}>{skill.providerName} • ⭐{skill.rating}</div>
                    <div style={{ fontSize: '12px', color: 'var(--gray-400)' }}>📍 {skill.location}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }}></span>
                      <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: '700' }}>Available Now</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: '800', fontSize: '18px', color: 'var(--gray-900)' }}>₹{skill.price}</div>
                    <button className="btn btn-danger btn-sm" onClick={() => handleCall(skill)} style={{ background: calling === skill._id ? '#22c55e' : undefined }}>
                      {calling === skill._id ? '✅ Calling...' : '📞 Call Now'}
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={() => { onBook(skill); onClose(); }}>📅 Book</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
