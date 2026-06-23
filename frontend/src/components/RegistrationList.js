import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './RegistrationList.css';

function RegistrationList({ refreshTrigger }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchRegistrations = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/registrations');
      setRegistrations(res.data.data);
    } catch (err) {
      setError('Failed to load registrations. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations, refreshTrigger]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this registration?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`/api/registrations/${id}`);
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert('Failed to delete. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="list-section">
      <div className="list-header">
        <div>
          <h2>All Registrations</h2>
          <p>{registrations.length} intern{registrations.length !== 1 ? 's' : ''} registered</p>
        </div>
        <button className="btn-refresh" onClick={fetchRegistrations}>
          ↻ Refresh
        </button>
      </div>

      {loading && (
        <div className="state-box">
          <div className="big-spinner" />
          <p>Loading registrations...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-box error-state">
          <div className="state-icon">⚠</div>
          <p>{error}</p>
          <button className="btn-link" onClick={fetchRegistrations}>Try again</button>
        </div>
      )}

      {!loading && !error && registrations.length === 0 && (
        <div className="state-box">
          <div className="state-icon empty-icon">📋</div>
          <p>No registrations yet. Be the first to apply!</p>
        </div>
      )}

      {!loading && !error && registrations.length > 0 && (
        <div className="table-wrap">
          <table className="reg-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Technology</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg, idx) => (
                <tr key={reg._id}>
                  <td className="td-num">{idx + 1}</td>
                  <td className="td-name">{reg.name}</td>
                  <td className="td-email">{reg.email}</td>
                  <td>
                    <span className="tech-badge">{reg.technology}</span>
                  </td>
                  <td className="td-date">{formatDate(reg.createdAt)}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(reg._id)}
                      disabled={deletingId === reg._id}
                    >
                      {deletingId === reg._id ? '...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RegistrationList;
