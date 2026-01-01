import React from 'react';

// Sidebar Component
const Sidebar = ({ selectedLanguage, onLanguageChange }) => {
  const languages = [
    "English", "हिंदी (Hindi)", "தமிழ் (Tamil)", "తెలుగు (Telugu)",
    "ಕನ್ನಡ (Kannada)", "മലയാളം (Malayalam)", "বাংলা (Bengali)",
    "मराठी (Marathi)", "ગુજરાતી (Gujarati)", "ਪੰਜਾਬੀ (Punjabi)"
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <div className="sidebar-top">
          <div className="brand">
            <div className="brand-logo">🏥</div>
            <div>
              <div className="brand-title">MedScan AI</div>
              <div className="brand-sub">Prescription Analyzer</div>
            </div>
          </div>
          <div className="badge">HIPAA</div>
        </div>

        <div className="form-group">
          <label className="form-label">Analysis Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="form-select"
            aria-label="Select analysis language"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        <div className="quick-card">
          <h3 className="quick-title">Quick Steps</h3>
          <ol className="guide-list">
            <li>Upload or capture prescription</li>
            <li>Click "Extract & Analyze"</li>
            <li>Review results & download</li>
          </ol>
        </div>

        <div className="tip-box">
          <div className="tip-icon">💡</div>
          <div>
            <div className="tip-title">Pro Tip</div>
            <div className="tip-text">Use good lighting and align the prescription within the frame for best OCR accuracy.</div>
          </div>
        </div>
      </div>

      <style>{`
        .sidebar { width: 100%; }
        @media (min-width: 1024px) { .sidebar { width: 320px; } }

        .sidebar-card {
          background: linear-gradient(180deg, #ffffff, #fbfdff);
          border-radius: 16px;
          padding: 1.25rem;
          box-shadow: 0 6px 20px rgba(2,6,23,0.08);
          border: 1px solid rgba(15,23,42,0.04);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sidebar-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand { display: flex; gap: 0.75rem; align-items: center; }
        .brand-logo { width: 44px; height: 44px; border-radius: 10px; display:flex; align-items:center; justify-content:center; background: linear-gradient(135deg,#0ea5e9,#8b5cf6); color:white; font-weight:700; }
        .brand-title { font-weight: 800; color: #0f172a; font-size: 1rem; }
        .brand-sub { font-size: 0.8rem; color: #64748b; }

        .badge { background: #eef2ff; color: #4338ca; padding: 0.35rem 0.6rem; border-radius: 999px; font-weight:700; font-size:0.75rem; }

        .form-group { margin-top: 0.25rem; }
        .form-label { font-weight:700; color:#334155; margin-bottom:0.5rem; display:block; }
        .form-select {
          width: 100%; padding: 0.7rem 0.9rem; border-radius: 10px; border: 1px solid #e6eef8; background: white; font-size: 0.95rem; color:#0f172a; box-shadow: 0 2px 8px rgba(11,46,78,0.03);
        }

        .quick-card { background: linear-gradient(180deg,#fbfdff,#ffffff); padding: 0.9rem; border-radius: 10px; border: 1px solid #f1f5f9; }
        .quick-title { margin:0 0 0.5rem 0; font-size:0.95rem; color:#0f172a; font-weight:800; }
        .guide-list { padding-left: 1.1rem; margin:0; color:#475569; line-height:1.6; font-size:0.92rem; }

        .tip-box { display:flex; gap:0.75rem; align-items:flex-start; background: linear-gradient(90deg,#fff7ed,#fffbf0); padding:0.8rem; border-radius:10px; border:1px solid #fff1e6; }
        .tip-icon { font-size:1.25rem; }
        .tip-title { font-weight:700; color:#92400e; margin-bottom:0.25rem; }
        .tip-text { font-size:0.9rem; color:#92400e; }
        @media (max-width: 899px) {
          .sidebar { display: none; }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;