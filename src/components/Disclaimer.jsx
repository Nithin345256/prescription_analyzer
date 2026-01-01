import React from 'react';

const Disclaimer = () => (
  <footer className="disclaimer-footer">
    <div className="disclaimer-container">
      <div className="disclaimer-box">
        <div className="disclaimer-icon">⚠️</div>
        <div className="disclaimer-content">
          <strong className="disclaimer-title">Medical Disclaimer</strong>
          <p className="disclaimer-text">
            MedScan AI provides informational insights only and does not replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for personal health concerns.
          </p>
        </div>
      </div>
      
      <div className="footer-links">
        <a href="#privacy" className="footer-link">Privacy Policy</a>
        <span className="footer-divider">•</span>
        <a href="#terms" className="footer-link">Terms of Service</a>
        <span className="footer-divider">•</span>
        <a href="#contact" className="footer-link">Contact Us</a>
      </div>
      
      <p className="copyright">
        © {new Date().getFullYear()} MedScan AI. All rights reserved.
      </p>
    </div>

    <style>{`
      .disclaimer-footer {
        background: linear-gradient(180deg, #f8fafc 0%, white 100%);
        padding: 3rem 1.5rem 2rem;
        margin-top: 4rem;
        border-top: 1px solid #e2e8f0;
      }
      .disclaimer-container {
        max-width: 1400px;
        margin: 0 auto;
      }
      .disclaimer-box {
        background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
        border: 2px solid #fecaca;
        border-radius: 16px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        display: flex;
        gap: 1rem;
        align-items: flex-start;
      }
      .disclaimer-icon {
        font-size: 2rem;
        flex-shrink: 0;
      }
      .disclaimer-content {
        flex: 1;
      }
      .disclaimer-title {
        color: #991b1b;
        font-size: 1.1rem;
        display: block;
        margin-bottom: 0.5rem;
      }
      .disclaimer-text {
        color: #7f1d1d;
        line-height: 1.7;
        margin: 0;
        font-size: 0.95rem;
      }
      .footer-links {
        text-align: center;
        margin-bottom: 1.5rem;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
      }
      .footer-link {
        color: #475569;
        text-decoration: none;
        font-weight: 500;
        font-size: 0.95rem;
        transition: color 0.2s;
      }
      .footer-link:hover {
        color: #3b82f6;
      }
      .footer-divider {
        color: #cbd5e1;
      }
      .copyright {
        text-align: center;
        color: #94a3b8;
        font-size: 0.875rem;
        margin: 0;
      }
    `}</style>
  </footer>
);

export default Disclaimer;