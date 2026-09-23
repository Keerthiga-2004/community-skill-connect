import { useState } from 'react';
import { api } from '../services/api';

const AddSkill = ({ onAdd, onClose, editSkill }) => {
  const [form, setForm] = useState(editSkill ? {
    skillName: editSkill.skillName,
    category: editSkill.category,
    price: editSkill.price,
    description: editSkill.description,
    location: editSkill.location,
    availability: editSkill.availability,
    image: editSkill.image,
    emergency: editSkill.emergency,
  } : {
    skillName: '', category: 'plumber', price: '', description: '',
    location: '', availability: '', image: '', emergency: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['plumber', 'tutor', 'baker', 'electrician', 'carpenter', 'cleaner', 'ac-technician', 'trainer', 'painter', 'gardener'];

  const handleSubmit = async () => {
    setError('');
    if (!form.skillName || !form.price || !form.location) {
      return setError('Skill name, price, and location are required.');
    }
    setLoading(true);
    try {
      let data;
      if (editSkill) {
        data = await api.updateSkill(editSkill._id, form);
      } else {
        data = await api.createSkill(form);
      }
      onAdd(data.skill);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save skill.');
    } finally {
      setLoading(false);
    }
  };

  const isModal = !!onClose;

  const content = (
    <div>
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', marginBottom: '14px', fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
          ⚠️ {error}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Skill Name *</label>
        <input className="form-input" placeholder="e.g. Expert Plumbing Services" value={form.skillName} onChange={e => setForm({ ...form, skillName: e.target.value })} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group">
          <label className="form-label">Category *</label>
          <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Price (₹) *</label>
          <input className="form-input" type="number" placeholder="e.g. 500" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Location *</label>
        <input className="form-input" placeholder="e.g. Koramangala, Bangalore" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
      </div>

      <div className="form-group">
        <label className="form-label">Availability</label>
        <input className="form-input" placeholder="e.g. Mon-Sat, 9AM-6PM" value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })} />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" placeholder="Describe your service in detail..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
      </div>

      <div className="form-group">
        <label className="form-label">Image URL (optional)</label>
        <input className="form-input" placeholder="https://... or leave blank for default" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', padding: '12px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
        <input type="checkbox" id="emergency" checked={form.emergency || false} onChange={e => setForm({ ...form, emergency: e.target.checked })} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
        <label htmlFor="emergency" style={{ fontSize: '13px', fontWeight: '700', color: 'var(--gray-700)', cursor: 'pointer', fontFamily: 'var(--font-display)' }}>
          🚨 Available for Emergency Calls
        </label>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        {isModal && <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose} disabled={loading}>Cancel</button>}
        <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleSubmit} disabled={loading}>
          {loading ? <span className="btn-spinner" /> : (editSkill ? '✅ Update Skill' : '✨ Add Skill')}
        </button>
      </div>
    </div>
  );

  if (!isModal) return content;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-md">
        <div className="modal-header">
          <div className="modal-title">{editSkill ? '✏️ Edit Skill' : '➕ Add New Skill'}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">{content}</div>
      </div>
    </div>
  );
};

export default AddSkill;
