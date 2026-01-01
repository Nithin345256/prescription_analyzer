import React from 'react';

const ResultsSection = ({ prescriptionText, analysisResult }) => {
  const handleDownload = () => {
    const blob = new Blob([analysisResult], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MedScan_Analysis_Report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="results-card">
      <div className="section-header">
        <h2 className="section-title">📄 Analysis Results</h2>
      </div>

      {prescriptionText && (
        <details className="extracted-section">
          <summary className="extracted-summary">
            <span className="summary-icon">📝</span>
            <span className="summary-text">Extracted Prescription Text</span>
            <span className="summary-arrow">▼</span>
          </summary>
          <div className="extracted-content">
            {prescriptionText}
          </div>
        </details>
      )}

      {analysisResult && (
        <div className="analysis-section">
          <div className="analysis-header">
            <div className="header-icon">🩺</div>
            <h3 className="analysis-title">Medical Analysis & Guidance</h3>
          </div>
          
          <div className="analysis-content">
            {analysisResult.split('\n').map((line, idx) => (
              <p key={idx} className="analysis-line">{line}</p>
            ))}
          </div>
          
          <button onClick={handleDownload} className="download-btn">
            <span>📥</span>
            <span>Download Full Report</span>
          </button>
        </div>
      )}

      {!prescriptionText && !analysisResult && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3 className="empty-title">No Results Yet</h3>
          <p className="empty-text">
            Upload a prescription above to see extracted text and receive AI-powered medical insights in your preferred language.
          </p>
        </div>
      )}

      <style>{`
        .results-card {
          background: white;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          border: 1px solid #f1f5f9;
          margin-top: 1.5rem;
        }
        .section-header {
          margin-bottom: 1.5rem;
        }
        .section-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }
        .extracted-section {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .extracted-summary {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          font-weight: 600;
          color: #334155;
          list-style: none;
          user-select: none;
        }
        .extracted-summary::-webkit-details-marker {
          display: none;
        }
        .summary-icon {
          font-size: 1.25rem;
        }
        .summary-text {
          flex: 1;
        }
        .summary-arrow {
          font-size: 0.875rem;
          transition: transform 0.3s;
        }
        .extracted-section[open] .summary-arrow {
          transform: rotate(180deg);
        }
        .extracted-content {
          margin-top: 1rem;
          padding: 1rem;
          background: white;
          border-radius: 12px;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          color: #334155;
          line-height: 1.6;
          max-height: 300px;
          overflow-y: auto;
          white-space: pre-wrap;
          border: 1px solid #e2e8f0;
        }
        .analysis-section {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          border-radius: 16px;
          padding: 1.5rem;
          border: 1px solid #bfdbfe;
        }
        .analysis-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .header-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        .analysis-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }
        .analysis-content {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          border: 1px solid #e2e8f0;
        }
        .analysis-line {
          color: #334155;
          line-height: 1.8;
          margin: 0 0 1rem;
          font-size: 1rem;
        }
        .analysis-line:last-child {
          margin-bottom: 0;
        }
        .download-btn {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          transition: all 0.3s;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }
        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }
        .download-btn:active {
          transform: translateY(0);
        }
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: #94a3b8;
        }
        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          opacity: 0.5;
        }
        .empty-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #64748b;
          margin: 0 0 1rem;
        }
        .empty-text {
          font-size: 1rem;
          line-height: 1.7;
          max-width: 500px;
          margin: 0 auto;
        }
      `}</style>
    </div>
  );
};

export default ResultsSection;