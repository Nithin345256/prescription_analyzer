import React from 'react';

const Hero = () => (
  <section className="hero">
    <div className="floating-shapes">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
    </div>
    
    <div className="hero-content">
      <div className="trust-badge">
        <span>✨</span> Trusted by 50,000+ patients & leading hospitals
      </div>
      
      <h1 className="hero-title">
        Transform Prescriptions Into
        <span className="gradient-text"> Clear Health Guidance</span>
      </h1>
      
      <p className="hero-subtitle">
        Upload any prescription—handwritten or printed. Get instant AI-powered analysis with medication details, dosage explanations, interaction warnings, and multilingual support in seconds.
      </p>
      
      <div className="hero-stats">
        <div className="stat-item">
          <div className="stat-value">99.4%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value">&lt;2s</div>
          <div className="stat-label">Analysis Time</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value">10+</div>
          <div className="stat-label">Languages</div>
        </div>
      </div>
    </div>
    
    <style>{`
      .hero {
        position: relative;
        padding: 4rem 1.5rem 3rem;
        background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #dbeafe 100%);
        overflow: hidden;
      }
      .floating-shapes {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
      }
      .shape {
        position: absolute;
        border-radius: 50%;
        opacity: 0.15;
        filter: blur(60px);
      }
      .shape-1 {
        width: 400px;
        height: 400px;
        background: #3b82f6;
        top: -200px;
        left: -100px;
        animation: float 20s infinite ease-in-out;
      }
      .shape-2 {
        width: 300px;
        height: 300px;
        background: #8b5cf6;
        bottom: -150px;
        right: -50px;
        animation: float 25s infinite ease-in-out reverse;
      }
      .shape-3 {
        width: 250px;
        height: 250px;
        background: #10b981;
        top: 50%;
        right: 20%;
        animation: float 30s infinite ease-in-out;
      }
      @keyframes float {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        33% { transform: translate(30px, -30px) rotate(5deg); }
        66% { transform: translate(-20px, 20px) rotate(-5deg); }
      }
      .hero-content {
        position: relative;
        z-index: 2;
        max-width: 900px;
        margin: 0 auto;
        text-align: center;
      }
      .trust-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        background: white;
        padding: 0.6rem 1.5rem;
        border-radius: 999px;
        font-size: 0.9rem;
        font-weight: 600;
        color: #0f766e;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        margin-bottom: 2rem;
      }
      .hero-title {
        font-size: clamp(2.25rem, 5vw, 3.5rem);
        font-weight: 900;
        line-height: 1.1;
        color: #0f172a;
        margin: 0 0 1.5rem;
        letter-spacing: -0.02em;
      }
      .gradient-text {
        display: inline-block;
        background: linear-gradient(135deg, #0ea5e9, #3b82f6, #8b5cf6);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: shimmer 3s infinite;
        background-size: 200% 200%;
      }
      @keyframes shimmer {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .hero-subtitle {
        font-size: clamp(1.05rem, 2.5vw, 1.25rem);
        color: #475569;
        line-height: 1.7;
        margin: 0 0 2.5rem;
        max-width: 720px;
        margin-left: auto;
        margin-right: auto;
      }
      .hero-stats {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        background: white;
        padding: 1.5rem 2rem;
        border-radius: 20px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        max-width: 600px;
        margin: 0 auto;
      }
      .stat-item {
        text-align: center;
      }
      .stat-value {
        font-size: 1.75rem;
        font-weight: 800;
        background: linear-gradient(135deg, #0ea5e9, #3b82f6);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        line-height: 1;
        margin-bottom: 0.25rem;
      }
      .stat-label {
        font-size: 0.875rem;
        color: #64748b;
        font-weight: 500;
      }
      .stat-divider {
        width: 1px;
        height: 40px;
        background: #e2e8f0;
      }
      @media (max-width: 768px) {
        .hero {
          padding: 3rem 1rem 2rem;
        }
        .hero-stats {
          flex-direction: column;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
        }
        .stat-divider {
          display: none;
        }
      }
    `}</style>
  </section>
);

export default Hero;