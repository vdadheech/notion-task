import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Phone, Book, GraduationCap, MessageSquare, Loader2 } from 'lucide-react';

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    college: '',
    year: '1st Year',
    reason: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/register`, formData);
      if (response.data.success) {
        navigate('/success', { state: { registration: formData } });
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        const errorMap = {};
        err.response.data.errors.forEach(e => {
          errorMap[e.path[0]] = e.message;
        });
        setErrors(errorMap);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-container">
      <section className="registration-section">
        <div className="form-card glass-card">
          <h2 className="gradient-text">Event Registration</h2>
          <p className="subtitle">Secure your spot at the Quantum Dev Summit.</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label><User size={14} /> Full Name</label>
              <input 
                name="fullName" 
                placeholder="John Doe" 
                value={formData.fullName}
                onChange={handleChange}
                required 
              />
              {errors.fullName && <span className="error">{errors.fullName}</span>}
            </div>

            <div className="input-row">
              <div className="input-group">
                <label><Mail size={14} /> Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className="input-group">
                <label><Phone size={14} /> Contact Number</label>
                <input 
                  name="contactNumber" 
                  placeholder="+1 234 567 890" 
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required 
                />
                {errors.contactNumber && <span className="error">{errors.contactNumber}</span>}
              </div>
            </div>

            <div className="input-row">
              <div className="input-group">
                <label><Book size={14} /> College / Branch</label>
                <input 
                  name="college" 
                  placeholder="Computer Science" 
                  value={formData.college}
                  onChange={handleChange}
                  required 
                />
                {errors.college && <span className="error">{errors.college}</span>}
              </div>
              <div className="input-group">
                <label><GraduationCap size={14} /> Year of Study</label>
                <select name="year" value={formData.year} onChange={handleChange}>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label><MessageSquare size={14} /> Why do you want to attend?</label>
              <textarea 
                name="reason" 
                rows="4" 
                placeholder="Tell us about your interests..."
                value={formData.reason}
                onChange={handleChange}
                required
              ></textarea>
              {errors.reason && <span className="error">{errors.reason}</span>}
            </div>

            <button type="submit" className="btn-primary full-width" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : "Complete Registration"}
            </button>
          </form>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .registration-container {
          min-height: 100vh;
          background: radial-gradient(circle at 90% 10%, rgba(255, 0, 122, 0.05) 0%, transparent 40%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .form-card {
          width: 100%;
          max-width: 800px;
          padding: 3rem;
        }
        .form-card h2 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .subtitle {
          color: var(--text-muted);
          margin-bottom: 2.5rem;
        }
        .input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .input-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .full-width {
          width: 100%;
          margin-top: 1rem;
        }
        .error {
          color: #ff4d4d;
          font-size: 0.8rem;
          margin-top: -1rem;
          display: block;
          margin-bottom: 1rem;
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 640px) {
          .input-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .form-card {
            padding: 2rem 1.5rem;
          }
        }
      `}} />
    </div>
  );
};

export default RegistrationPage;
