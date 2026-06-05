import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Mail, Phone, Calendar } from 'lucide-react';

const AdminPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await axios.get(`${apiUrl}/api/registrations`);
        setRegistrations(response.data.data);
      } catch (err) {
        console.error("Error fetching registrations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, []);

  return (
    <div className="admin-container">
      <section>
        <div className="admin-header">
          <h2 className="gradient-text">Registered Participants</h2>
          <span className="count-badge">{registrations.length} Total</span>
        </div>

        {loading ? (
          <p>Loading registrations...</p>
        ) : (
          <div className="table-wrapper glass-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact Info</th>
                  <th>College/Year</th>
                  <th>Reason</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg.id}>
                    <td><strong>{reg.fullName}</strong></td>
                    <td>
                      <div className="contact-cell">
                        <Mail size={12} /> {reg.email}<br/>
                        <Phone size={12} /> {reg.contactNumber}
                      </div>
                    </td>
                    <td>{reg.college} ({reg.year})</td>
                    <td><div className="reason-cell">{reg.reason}</div></td>
                    <td>{new Date(reg.registrationDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .admin-container {
          padding: 4rem 1rem;
          min-height: 100vh;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .count-badge {
          background: var(--primary);
          color: black;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: bold;
          font-size: 0.8rem;
        }
        .table-wrapper {
          overflow-x: auto;
          padding: 1rem;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 800px;
        }
        .admin-table th {
          padding: 1.5rem 1rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          text-transform: uppercase;
          border-bottom: 1px solid var(--glass-border);
        }
        .admin-table td {
          padding: 1.5rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 0.9rem;
        }
        .contact-cell {
          line-height: 1.8;
          color: var(--text-muted);
        }
        .reason-cell {
          max-width: 250px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: var(--text-muted);
        }
        tr:hover td {
          background: rgba(255, 255, 255, 0.02);
        }
      `}} />
    </div>
  );
};

export default AdminPage;
