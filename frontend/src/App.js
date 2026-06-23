import React, { useState } from 'react';
import './App.css';
import RegistrationForm from './components/RegistrationForm';
import RegistrationList from './components/RegistrationList';

function App() {
  const [activeTab, setActiveTab] = useState('form');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">C</div>
            <div>
              <span className="logo-name">CODIORA</span>
              <span className="logo-tagline">Our Code Builds Your Vision</span>
            </div>
          </div>
          <nav className="nav">
            <button
              className={`nav-btn ${activeTab === 'form' ? 'active' : ''}`}
              onClick={() => setActiveTab('form')}
            >
              Register
            </button>
            <button
              className={`nav-btn ${activeTab === 'list' ? 'active' : ''}`}
              onClick={() => setActiveTab('list')}
            >
              View Registrations
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">Week 1 Task — MERN Stack</div>
        <h1 className="hero-title">
          Internship<br />
          <span className="hero-accent">Registration Portal</span>
        </h1>
        <p className="hero-sub">
          Join Codiora's internship program. Fill out the form below and get started on your tech journey.
        </p>
      </section>

      {/* Main Content */}
      <main className="main">
        {activeTab === 'form' ? (
          <RegistrationForm onSuccess={handleSuccess} switchToList={() => setActiveTab('list')} />
        ) : (
          <RegistrationList refreshTrigger={refreshTrigger} />
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Codiora House (Private) Limited · Built with React, Node.js, Express & MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
