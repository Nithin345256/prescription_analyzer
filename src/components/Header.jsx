import React from 'react';

// Header Component with Premium Design
const Header = () => (
  <header className="header">
    <div className="header-inner">
      <div className="logo">
        <div className="logo-icon-wrapper">
          <span className="logo-icon">🏥</span>
        </div>
        <div>
          <h1 className="logo-text">MedScan AI</h1>
          <p className="logo-tagline">Powered by Advanced AI</p>
        </div>
      </div>
      <div className="header-badge">
        <span className="status-dot"></span>
        HIPAA Compliant
      </div>
    </div>
    <style>{`
      .header {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(20px);
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
        position: sticky;
        top: 0;
        z-index: 1000;
        border-bottom: 1px solid rgba(226, 232, 240, 0.8);
      }
      .header-inner {
        max-width: 1400px;
        margin: 0 auto;
        padding: 1rem 1.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .logo {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      .logo-icon-wrapper {
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, #0ea5e9, #3b82f6);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
      }
      .logo-icon {
        font-size: 1.75rem;
      }
      .logo-text {
        font-size: 1.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, #0ea5e9, #3b82f6, #8b5cf6);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        margin: 0;
        line-height: 1.2;
      }
      .logo-tagline {
        font-size: 0.75rem;
        color: #64748b;
        margin: 0;
        font-weight: 500;
      }
      .header-badge {
        background: #dcfce7;
        color: #166534;
        padding: 0.5rem 1rem;
        border-radius: 999px;
        font-size: 0.875rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .status-dot {
        width: 8px;
        height: 8px;
        background: #22c55e;
        border-radius: 50%;
        animation: pulse 2s infinite;
      }
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      @media (max-width: 768px) {
        .header-badge {
          display: none;
        }
      }
    `}</style>
  </header>
);

export default Header;