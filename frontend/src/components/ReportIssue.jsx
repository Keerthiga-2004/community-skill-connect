import { useState } from 'react';
import { api } from '../../services/api';

const issueTypes = ['Payment problem', 'Booking issue', 'Provider no-show', 'Poor service quality', 'App bug', 'Account issue', 'Other'];

const ReportIssue = ({ onClose, onReported }) => {
  const [form, setForm] = useState({ type: issueTypes[0], description: '', priority: 'medium' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    if (!form.description.trim()) return setError('Please describe the issue.');
    setLoading(true);
    try {
      const data = await api.reportIssue(form);
      onReported?.(data.issue);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to report issue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-md">
        <div className="modal-header">
          <div className="modal-title">⚠️ Report an Issue</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', marginBottom: '14px', fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Issue Type *</label>
            <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              {issueTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-textarea"
              placeholder="Tell us what went wrong, including any booking or provider details..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={5}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose} disabled={loading}>Cancel</button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleSubmit} disabled={loading}>
              {loading ? <span className="btn-spinner" /> : '📩 Submit Report'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
