import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, ArrowLeft } from 'lucide-react';

const SuccessPage = () => {
  const location = useLocation();
  const registration = location.state?.registration;

  if (!registration) {
    return (
      <div className="status-container">
        <h1>Access Denied</h1>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="success-container">
      <div className="success-card glass-card">
        <CheckCircle size={80} className="success-icon" />
        <h1 className="gradient-text">Registration Successful!</h1>
        <p className="welcome-msg">Welcome to the future, <strong>{registration.fullName}</strong>. We've sent a confirmation email to {registration.email}.</p>
        
        <div className="event-summary">
          <h3>Event Details Summary</h3>
          <div className="summary-item">
            <Calendar size={18} />
            <span>June 24, 2026 | 10:00 AM</span>
          </div>
          <div className="summary-item">
            <MapPin size={18} />
            <span>Silicon Valley Convention Center</span>
          </div>
        </div>

        <div className="actions">
          <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to Event Home</Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .success-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at 50% 50%, rgba(0, 242, 254, 0.1) 0%, transparent 60%);
          padding: 2rem;
        }
        .success-card {
          max-width: 600px;
          text-align: center;
          padding: 4rem;
        }
        .success-icon {
          color: #00ff88;
          margin-bottom: 2rem;
          filter: drop-shadow(0 0 15px rgba(0, 255, 136, 0.4));
        }
        .welcome-msg {
          color: var(--text-muted);
          margin: 1.5rem 0 3rem;
          font-size: 1.1rem;
        }
        .event-summary {
          background: rgba(0, 0, 0, 0.3);
          padding: 2rem;
          border-radius: 16px;
          text-align: left;
          margin-bottom: 3rem;
        }
        .event-summary h3 {
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--primary);
        }
        .summary-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.8rem;
          color: var(--text-main);
        }
        .back-link {
          color: var(--text-muted);
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: color 0.3s;
        }
        .back-link:hover {
          color: var(--primary);
        }
      `}} />
    </div>
  );
};

export default SuccessPage;
