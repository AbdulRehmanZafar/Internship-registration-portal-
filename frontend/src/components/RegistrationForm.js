import React, { useState } from 'react';
import axios from 'axios';
import './RegistrationForm.css';

const TECHNOLOGIES = [
  'MERN Stack',
  'MEAN Stack',
  'React.js',
  'Node.js',
  'Flutter',
  'WordPress',
  'Data Analysis',
  'Graphic Designing',
  'Other',
];

const initialState = { name: '', email: '', technology: '' };

function RegistrationForm({ onSuccess, switchToList }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
  const [serverMsg, setServerMsg] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2)
      errs.name = 'Name must be at least 2 characters.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email))
      errs.email = 'Please enter a valid email address.';
    if (!formData.technology) errs.technology = 'Please select a technology.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus('loading');
    setServerMsg('');

    try {
      const res = await axios.post('/api/registrations', formData);
      setStatus('success');
      setServerMsg(res.data.message);
      setFormData(initialState);
      onSuccess();
    } catch (err) {
      setStatus('error');
      setServerMsg(
        err.response?.data?.message || 'Something went wrong. Please try again.'
      );
    }
  };

  const handleReset = () => {
    setStatus(null);
    setServerMsg('');
    setErrors({});
    setFormData(initialState);
  };

  if (status === 'success') {
    return (
      <div className="card success-card">
        <div className="success-icon">✓</div>
        <h2>Registration Successful!</h2>
        <p>{serverMsg}</p>
        <div className="success-actions">
          <button className="btn btn-primary" onClick={switchToList}>
            View All Registrations
          </button>
          <button className="btn btn-outline" onClick={handleReset}>
            Register Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card form-card">
      <div className="form-header">
        <h2>Apply for Internship</h2>
        <p>Fill in your details to register for the Codiora internship program.</p>
      </div>

      {status === 'error' && (
        <div className="alert alert-error">
          <span>⚠</span> {serverMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div className={`field ${errors.name ? 'field-error' : ''}`}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Ali Hassan"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
          />
          {errors.name && <span className="field-msg">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className={`field ${errors.email ? 'field-error' : ''}`}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. ali@gmail.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />
          {errors.email && <span className="field-msg">{errors.email}</span>}
        </div>

        {/* Technology */}
        <div className={`field ${errors.technology ? 'field-error' : ''}`}>
          <label htmlFor="technology">Technology / Track</label>
          <select
            id="technology"
            name="technology"
            value={formData.technology}
            onChange={handleChange}
          >
            <option value="">— Select a technology —</option>
            {TECHNOLOGIES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.technology && <span className="field-msg">{errors.technology}</span>}
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-full"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <span className="spinner-wrap"><span className="spinner" /> Submitting...</span>
          ) : (
            'Submit Registration'
          )}
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;
