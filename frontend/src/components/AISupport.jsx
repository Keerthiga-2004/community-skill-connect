import { useState, useRef, useEffect } from 'react';

const aiResponses = {
  plumber: "I can help connect you with our top-rated plumbers! We have verified plumbers available in your area today. Would you like to browse plumbing services?",
  electrician: "Great news! We have certified electricians ready in your area. Our electricians specialise in emergency electrical work and are available today. Shall I show you their profiles?",
  tutor: "We have excellent tutors on our platform! They teach Math, Science, and English for various grades with flexible timings. Want me to help you find one?",
  baker: "Our bakers are wonderful! They create custom cakes for all occasions. Most require 24-hour advance notice for custom orders. Would you like to browse bakers?",
  carpenter: "We have skilled carpenters available! They handle all kinds of woodwork and furniture. Shall I help you find one?",
  cleaner: "We have professional cleaning services! They cover deep cleaning, bathroom sanitization, kitchen degreasing and more. Want to book one?",
  'ac-technician': "Our AC technicians are certified for all brands — installation, servicing, gas refilling, and emergency repairs. Same-day service available! Want to book?",
  trainer: "We have certified yoga instructors and personal trainers available for home sessions! Shall I help you find one?",
  hello: "Hello! Welcome to Community Skill Connect! I'm SkillBot, your AI assistant. I can help you find skilled professionals, answer questions, or help with bookings. What can I help you with today?",
  booking: "To book a service: Browse skills on your dashboard → click Book Now on any skill card → choose your preferred date and time → confirm and choose payment. Simple!",
  payment: "We accept: Cash on delivery, UPI (GPay, PhonePe, Paytm), Credit Card, and Debit Card. All online payments are secured. Any other questions?",
  emergency: "For emergencies, click the 🚨 Emergency button at the top navbar. We'll immediately show available providers who respond to emergency calls. Most arrive within 60 minutes!",
  cancel: "To cancel a booking, go to My Bookings and click Cancel. Free cancellation is available up to 2 hours before the scheduled time. Late cancellations may incur a fee.",
  default: "Thank you for reaching out! I'm here to help you find the right service professional. Could you describe what service you need? I can help with plumbing, electrical, tutoring, baking, carpentry, cleaning, AC repair, and fitness training.",
};

const AISupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'ai', text: "Hello! 👋 I'm SkillBot, your AI assistant for Community Skill Connect. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const getAIResponse = (text) => {
    const lower = text.toLowerCase();
    for (const [key, response] of Object.entries(aiResponses)) {
      if (lower.includes(key)) return response;
    }
    return aiResponses.default;
  };

  const sendMessage = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), from: 'user', text: msg }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'ai', text: getAIResponse(msg) }]);
      setTyping(false);
    }, 1000 + Math.random() * 700);
  };

  const quickQueries = ['Find a plumber', 'Book a tutor', 'Emergency help', 'Payment options', 'Cancel booking'];

  return (
    <div className="ai-chat-widget">
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div className="ai-avatar">🤖</div>
            <div className="ai-chat-header-info">
              <div className="ai-chat-name">SkillBot</div>
              <div className="ai-chat-status">
                <span className="ai-status-dot"></span>
                Online • AI Support
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer', marginLeft: 'auto', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
          </div>

          <div className="ai-chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`ai-message ${msg.from === 'user' ? 'user' : ''}`}>
                <div className="ai-msg-avatar">{msg.from === 'ai' ? '🤖' : '👤'}</div>
                <div className="ai-msg-bubble">{msg.text}</div>
              </div>
            ))}
            {typing && (
              <div className="ai-message">
                <div className="ai-msg-avatar">🤖</div>
                <div className="ai-msg-bubble">
                  <div className="ai-typing"><span></span><span></span><span></span></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div style={{ padding: '8px 12px', display: 'flex', gap: '6px', flexWrap: 'wrap', borderTop: '1px solid var(--gray-200)', background: 'var(--white)' }}>
              {quickQueries.map(q => (
                <button key={q} onClick={() => sendMessage(q)} style={{ padding: '4px 10px', borderRadius: '20px', border: '1px solid var(--primary)', color: 'var(--primary)', background: 'var(--primary-light)', fontSize: '11px', fontWeight: '700', cursor: 'pointer', fontFamily: 'var(--font-display)' }}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="ai-chat-input-row">
            <input
              className="ai-chat-input"
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button className="ai-send-btn" onClick={() => sendMessage()}>➤</button>
          </div>
        </div>
      )}
      <button className="ai-chat-bubble" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '🤖'}
      </button>
    </div>
  );
};

export default AISupport;
