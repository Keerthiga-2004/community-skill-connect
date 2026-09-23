import { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Stars = ({ rating }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map(i => (
      <span key={i} className={`star ${i <= Math.round(rating) ? '' : 'empty'}`}>★</span>
    ))}
  </div>
);

const SkillCard = ({ skill, onBook, isProvider, onEdit, onDelete, onSkillUpdated }) => {
  const { user } = useAuth();
  const [showReviews, setShowReviews] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState(skill.reviewsList || []);
  const [reviewSent, setReviewSent] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);

  const categoryIcons = {
    plumber: '🔧', tutor: '📚', baker: '🎂', electrician: '⚡',
    carpenter: '🪚', cleaner: '🧹', 'ac-technician': '❄️', trainer: '🧘', default: '🛠️',
  };

  const handleSendReview = async () => {
    if (!reviewText.trim()) return;
    setReviewLoading(true);
    try {
      const data = await api.addReview(skill._id, { rating: reviewRating, comment: reviewText });
      setReviews(data.skill.reviewsList);
      setReviewText('');
      setReviewSent(true);
      if (onSkillUpdated) onSkillUpdated(data.skill);
      setTimeout(() => setReviewSent(false), 3000);
    } catch (err) {
      alert(err.message);
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div className="skill-card">
      <div className="skill-card-image">
        <img
          src={skill.image}
          alt={skill.skillName}
          loading="lazy"
          onError={e => e.target.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=300&fit=crop'}
        />
        <span className="skill-card-badge">{categoryIcons[skill.category] || categoryIcons.default} {skill.category}</span>
        {skill.emergency && <span className="emergency-badge">🚨 Emergency</span>}
        <div className="skill-card-rating-overlay">⭐ {skill.rating} ({reviews.length})</div>
      </div>

      <div className="skill-card-body">
        <div className="skill-card-title">{skill.skillName}</div>

        <div className="skill-card-provider">
          <div className="skill-card-provider-avatar">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${skill.providerName}`} alt="" />
          </div>
          <span className="skill-card-provider-name">{skill.providerName}</span>
        </div>

        <div className="skill-card-meta">
          <div className="skill-card-meta-row"><span>📍</span><span>{skill.location}</span></div>
          <div className="skill-card-meta-row"><span>🕐</span><span>{skill.availability || 'Flexible'}</span></div>
        </div>

        <p className="skill-card-desc">{skill.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Stars rating={skill.rating} />
          <span style={{ fontSize: '12px', color: 'var(--gray-400)' }}>{reviews.length} reviews</span>
        </div>

        <button
          className="btn-link"
          onClick={() => setShowReviews(!showReviews)}
          style={{ fontSize: '12.5px', color: 'var(--primary)', fontWeight: '700', background: 'none', border: 'none', cursor: 'pointer', padding: '0' }}
        >
          {showReviews ? '▲ Hide Reviews' : '▼ View Reviews & Write a Review'}
        </button>

        {showReviews && (
          <div className="reviews-section">
            {reviews.length === 0 && (
              <p style={{ fontSize: '13px', color: 'var(--gray-400)', padding: '8px 0' }}>No reviews yet. Be the first!</p>
            )}
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-header">
                  <span className="review-user">{r.userName || r.user}</span>
                  <span className="review-date">{new Date(r.date).toLocaleDateString()}</span>
                </div>
                <div style={{ display: 'flex', gap: '2px', marginBottom: '5px' }}>
                  {[1, 2, 3, 4, 5].map(s => <span key={s} style={{ color: s <= r.rating ? '#fbbf24' : '#e2e8f0', fontSize: '12px' }}>★</span>)}
                </div>
                <p className="review-comment">{r.comment}</p>
              </div>
            ))}
            {!isProvider && user && (
              <div style={{ marginTop: '12px', padding: '14px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-200)' }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--gray-700)', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>Write a Review</div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                  {[1, 2, 3, 4, 5].map(s => (
                    <span key={s} onClick={() => setReviewRating(s)} style={{ fontSize: '20px', cursor: 'pointer', color: s <= reviewRating ? '#fbbf24' : '#e2e8f0' }}>★</span>
                  ))}
                </div>
                <textarea
                  className="form-textarea"
                  placeholder="Share your experience..."
                  value={reviewText}
                  onChange={e => setReviewText(e.target.value)}
                  style={{ minHeight: '70px', marginBottom: '8px' }}
                />
                {reviewSent ? (
                  <div style={{ color: 'var(--success)', fontWeight: '700', fontSize: '13px' }}>✅ Review posted!</div>
                ) : (
                  <button className="btn btn-primary btn-sm" onClick={handleSendReview} disabled={reviewLoading}>
                    {reviewLoading ? '...' : 'Send Review'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="skill-card-footer">
        <div className="skill-card-price">
          <span className="skill-card-price-amount">₹{skill.price}</span>
          <span className="skill-card-price-label">per visit</span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {isProvider ? (
            <>
              <button className="btn btn-outline btn-sm" onClick={() => onEdit(skill)}>✏️ Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => onDelete(skill._id)}>🗑️</button>
            </>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => onBook(skill)}>📅 Book Now</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
