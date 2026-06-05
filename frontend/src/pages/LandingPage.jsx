import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, User, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">QUANTUM DEV <br/><span className="gradient-text">SUMMIT 2026</span></h1>
          <p className="hero-tagline">Architecting the future of software through quantum-inspired computing and AI integration.</p>
          <div className="hero-cta">
            <Link to="/register" className="btn-primary">Register Now <ArrowRight size={18} inline="true" style={{marginLeft: '8px', verticalAlign: 'middle'}} /></Link>
          </div>
        </div>
        <div className="hero-image-container">
          <img src="/banner.png" alt="Quantum Dev Summit Event Banner" className="hero-banner" />
        </div>
      </header>

      {/* About Section */}
      <section className="about-section glass-card">
        <div className="section-header">
          <h2 className="gradient-text">About the Event</h2>
          <p>Join world-class engineers and innovators for a deep dive into next-generation development patterns.</p>
        </div>
        
        <div className="details-grid">
          <div className="detail-item">
            <Calendar className="icon" size={32} />
            <div>
              <h3>Date & Time</h3>
              <p>June 24, 2026 | 10:00 AM - 6:00 PM</p>
            </div>
          </div>
          <div className="detail-item">
            <MapPin className="icon" size={32} />
            <div>
              <h3>Venue / Platform</h3>
              <p>Silicon Valley Convention Center / Virtual Stream</p>
            </div>
          </div>
          <div className="detail-item">
            <User className="icon" size={32} />
            <div>
              <h3>Speaker / Mentor</h3>
              <p>Dr. Elena Vance, Lead Quantum Architect @ NextLabs</p>
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .hero-section {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          background: radial-gradient(circle at 10% 20%, rgba(0, 242, 254, 0.05) 0%, transparent 50%);
        }
        .hero-content {
          max-width: 600px;
          z-index: 2;
        }
        .hero-title {
          font-size: 5rem;
          line-height: 1;
          margin-bottom: 1.5rem;
        }
        .hero-tagline {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
        }
        .hero-image-container {
          position: absolute;
          right: 0;
          top: 0;
          height: 100vh;
          width: 55%;
          overflow: hidden;
          mask-image: linear-gradient(to left, black 70%, transparent);
          -webkit-mask-image: linear-gradient(to left, black 70%, transparent);
        }
        .hero-banner {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.7) contrast(1.2);
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-header h2 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }
        .detail-item {
          display: flex;
          gap: 1.5rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 16px;
          transition: 0.3s;
        }
        .detail-item:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-5px);
        }
        .icon {
          color: var(--primary);
        }
        @media (max-width: 1024px) {
          .hero-section {
            flex-direction: column;
            justify-content: center;
            text-align: center;
            padding-top: 100px;
          }
          .hero-image-container {
            position: relative;
            width: 100%;
            height: 400px;
            margin-top: 2rem;
            mask-image: none;
            -webkit-mask-image: none;
          }
          .hero-title {
            font-size: 3rem;
          }
        }
      `}} />
    </div>
  );
};

export default LandingPage;
