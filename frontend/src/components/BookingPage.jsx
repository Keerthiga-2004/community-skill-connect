import { useState } from 'react';
import { api } from '../services/api';

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM',
];

const BookingPage = ({ skill, onClose, onConfirm, emergency = false }) => {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [payment, setPayment] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  const paymentMethods = [
    { id: 'cash', icon: '💵', label: 'Cash', sub: 'Pay on delivery' },
    { id: 'upi', icon: '📱', label: 'UPI', sub: 'GPay, PhonePe, Paytm' },
    { id: 'credit', icon: '💳', label: 'Credit Card', sub: 'All major cards' },
    { id: 'debit', icon: '🏦', label: 'Debit Card', sub: 'All bank cards' },
  ];

  const handleConfirm = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await api.createBooking({
        skillId: skill._id,
        date, time, address, payment,
        emergency,
      });
      setBooking(data.booking);
      setStep(3);
      if (onConfirm) onConfirm(data.booking);
    } catch (err) {
      setError(err.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-lg">
        <div className="modal-header">
          <div>
            <div className="modal-title">
              {step === 1 && '📅 Book Service'}
              {step === 2 && '💳 Payment Method'}
              {step === 3 && '✅ Booking Confirmed!'}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--gray-500)', marginTop: '3px' }}>
              {step === 1 && skill.skillName}
              {step === 2 && `Total: ₹${skill.price}`}
              {step === 3 && 'Your booking is confirmed'}
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', marginBottom: '16px', fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
              ⚠️ {error}
            </div>
          )}

          {step === 1 && (
            <>
              <div style={{ display: 'flex', gap: '16px', padding: '16px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', marginBottom: '20px', border: '1px solid var(--gray-200)' }}>
                <img src={skill.image} alt="" style={{ width: '70px', height: '70px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: '700', color: 'var(--gray-900)' }}>{skill.skillName}</div>
                  <div style={{ fontSize: '13px', color: 'var(--gray-500)', margin: '3px 0' }}>by {skill.providerName}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: '800', color: 'var(--primary)', fontSize: '18px' }}>₹{skill.price}</div>
                </div>
              </div>

              <div className="booking-grid">
                <div className="form-group">
                  <label className="form-label">📅 Select Date</label>
                  <input type="date" className="form-input" min={today} value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">📍 Your Address</label>
                  <input type="text" className="form-input" placeholder="Enter your address" value={address} onChange={e => setAddress(e.target.value)} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">🕐 Select Time Slot</label>
                <div className="time-slots-grid">
                  {timeSlots.map(slot => (
                    <button key={slot} className={`time-slot-btn ${time === slot ? 'selected' : ''}`} onClick={() => setTime(slot)}>{slot}</button>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: '16px' }} disabled={!date || !time || !address} onClick={() => setStep(2)}>
                Continue to Payment →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ padding: '14px 16px', background: 'var(--primary-light)', borderRadius: 'var(--radius-md)', marginBottom: '20px', border: '1px solid #bfdbfe' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--gray-600)' }}>📅 {date} at {time}</span>
                  <span style={{ fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--gray-900)' }}>₹{skill.price}</span>
                </div>
              </div>

              <div style={{ marginBottom: '10px', fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '15px', color: 'var(--gray-800)' }}>Choose Payment Method</div>

              <div className="payment-methods">
                {paymentMethods.map(pm => (
                  <div key={pm.id} className={`payment-option ${payment === pm.id ? 'selected' : ''}`} onClick={() => setPayment(pm.id)}>
                    <span className="payment-icon">{pm.icon}</span>
                    <div>
                      <div className="payment-label">{pm.label}</div>
                      <div className="payment-sublabel">{pm.sub}</div>
                    </div>
                    {payment === pm.id && <span style={{ marginLeft: 'auto', color: 'var(--primary)', fontSize: '18px' }}>✓</span>}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary btn-lg" style={{ flex: 1 }} disabled={!payment || loading} onClick={handleConfirm}>
                  {loading ? <span className="btn-spinner" /> : '🎉 Confirm Booking'}
                </button>
              </div>
            </>
          )}

          {step === 3 && booking && (
            <div className="success-state">
              <div className="success-icon">✅</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '10px' }}>Booking Confirmed!</h3>
              <p style={{ color: 'var(--gray-500)', marginBottom: '20px', fontSize: '14px' }}>
                Your booking with <strong>{skill.providerName}</strong> is confirmed. They'll contact you shortly.
              </p>
              <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)', padding: '18px', marginBottom: '20px', border: '1px solid var(--gray-200)', textAlign: 'left' }}>
                {[
                  ['Service', skill.skillName],
                  ['Provider', skill.providerName],
                  ['Date', date],
                  ['Time', time],
                  ['Address', address],
                  ['Payment', paymentMethods.find(p => p.id === payment)?.label],
                  ['Amount', `₹${skill.price}`],
                  ['Status', 'Pending Confirmation'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--gray-200)', fontSize: '13px' }}>
                    <span style={{ color: 'var(--gray-500)', fontWeight: '600' }}>{k}</span>
                    <span style={{ color: 'var(--gray-800)', fontWeight: '700' }}>{v}</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-full" onClick={onClose}>Done 🎊</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
