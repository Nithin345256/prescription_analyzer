import React, { useState, useRef } from 'react';

const UploadSection = ({ onAnalyze, isLoading, error, clearError }) => {
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadMethod, setUploadMethod] = useState('upload');
  const [analysisResult, setAnalysisResult] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFileChange = (e) => {
    clearError();
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setAnalysisResult(null);
    }
  };

  const handleCameraCapture = (e) => {
    clearError();
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setAnalysisResult(null);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!imagePreview) {
      alert('⚠️ Please upload or capture an image first.');
      return;
    }

    const file = uploadMethod === 'upload' 
      ? fileInputRef.current?.files?.[0]
      : cameraInputRef.current?.files?.[0];

    if (file) {
      const result = await onAnalyze(file);
      if (result) {
        setAnalysisResult(result);
      }
    }
  };

  return (
    <div className="prescription-analyzer">
      <div className="analyzer-header">
        <div className="header-content">
          <div className="logo-badge">
            <span className="logo-icon">💊</span>
            <span className="logo-text">RxAnalyzer</span>
          </div>
          <h1 className="main-title">Medical Prescription Analysis</h1>
          <p className="main-subtitle">AI-powered prescription interpretation with instant results</p>
        </div>
      </div>

      <div className="analyzer-container">
        {/* Left Panel - Upload Section */}
        <div className="left-panel">
          <div className="panel-card upload-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">📸</span>
                Upload Prescription
              </h2>
              <p className="card-subtitle">Clear images produce better results</p>
            </div>

            {error && (
              <div className="error-alert">
                <span className="error-icon">⚠️</span>
                <div className="error-content">
                  <div className="error-title">Analysis Error</div>
                  <div className="error-message">{error}</div>
                </div>
                <button onClick={clearError} className="error-close">×</button>
              </div>
            )}

            <div className="upload-method-selector">
              <div 
                className={`method-pill ${uploadMethod === 'upload' ? 'active' : ''}`} 
                onClick={() => setUploadMethod('upload')}
              >
                <span className="method-icon">📁</span>
                <span className="method-label">Upload File</span>
              </div>
              <div 
                className={`method-pill ${uploadMethod === 'camera' ? 'active' : ''}`} 
                onClick={() => setUploadMethod('camera')}
              >
                <span className="method-icon">📷</span>
                <span className="method-label">Take Photo</span>
              </div>
            </div>

            <div className="upload-area">
              {!imagePreview ? (
                <label className="upload-dropzone">
                  <div className="dropzone-content">
                    <div className="upload-icon-large">
                      {uploadMethod === 'upload' ? '📤' : '📷'}
                    </div>
                    <div className="upload-text-primary">
                      {uploadMethod === 'upload' ? 'Drop your prescription here' : 'Tap to capture photo'}
                    </div>
                    <div className="upload-text-secondary">
                      or click to browse
                    </div>
                    <div className="upload-specs">
                      <span className="spec-badge">PNG</span>
                      <span className="spec-badge">JPG</span>
                      <span className="spec-badge">Max 10MB</span>
                    </div>
                  </div>

                  {uploadMethod === 'upload' ? (
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileChange} 
                      ref={fileInputRef} 
                      className="file-input" 
                    />
                  ) : (
                    <input 
                      type="file" 
                      accept="image/*" 
                      capture="environment" 
                      onChange={handleCameraCapture} 
                      ref={cameraInputRef} 
                      className="file-input" 
                    />
                  )}
                </label>
              ) : (
                <div className="preview-container">
                  <div className="preview-frame">
                    <img src={imagePreview} alt="Prescription preview" className="preview-image" />
                    <button 
                      onClick={() => {
                        setImagePreview(null);
                        setAnalysisResult(null);
                      }} 
                      className="preview-remove"
                    >
                      ×
                    </button>
                  </div>
                  <div className="preview-info">
                    <div className="info-badge success">
                      <span className="badge-icon">✓</span>
                      Image loaded successfully
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="actions-section">
              <button 
                onClick={handleAnalyzeClick} 
                disabled={isLoading || !imagePreview} 
                className={`btn-analyze ${isLoading ? 'loading' : ''}`}
              >
                {isLoading ? (
                  <>
                    <span className="loader-spinner"></span>
                    <span>Analyzing Prescription...</span>
                  </>
                ) : (
                  <>
                    <span className="btn-icon">🔍</span>
                    <span>Extract & Analyze</span>
                  </>
                )}
              </button>
            </div>

            {!imagePreview && (
              <div className="upload-tips">
                <div className="tips-title">📋 Tips for best results:</div>
                <ul className="tips-list">
                  <li>Ensure good lighting</li>
                  <li>Keep text clearly visible</li>
                  <li>Avoid shadows and glare</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Results Section */}
        <div className="right-panel">
          <div className="panel-card results-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">📊</span>
                Analysis Results
              </h2>
              <p className="card-subtitle">Detailed prescription breakdown</p>
            </div>

            <div className="results-content">
              {!imagePreview && !analysisResult && (
                <div className="empty-state">
                  <div className="empty-icon">📋</div>
                  <div className="empty-title">No Analysis Yet</div>
                  <div className="empty-text">
                    Upload a prescription image to see detailed analysis results here
                  </div>
                  <div className="empty-features">
                    <div className="feature-item">
                      <span className="feature-icon">✓</span>
                      <span>Medication names</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">✓</span>
                      <span>Dosage information</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">✓</span>
                      <span>Usage instructions</span>
                    </div>
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="loading-state">
                  <div className="loading-animation">
                    <div className="pulse-ring"></div>
                    <div className="pulse-ring delay-1"></div>
                    <div className="pulse-ring delay-2"></div>
                  </div>
                  <div className="loading-title">Analyzing Your Prescription</div>
                  <div className="loading-text">
                    Our AI is extracting and interpreting the prescription details...
                  </div>
                  <div className="loading-progress">
                    <div className="progress-bar"></div>
                  </div>
                </div>
              )}

              {analysisResult && !isLoading && (
                <div className="results-display">
                  <div className="result-success-banner">
                    <span className="banner-icon">✓</span>
                    <span>Analysis completed successfully</span>
                  </div>
                  <div className="result-data">
                    {analysisResult}
                  </div>
                </div>
              )}

              {imagePreview && !isLoading && !analysisResult && (
                <div className="waiting-state">
                  <div className="waiting-icon">⏳</div>
                  <div className="waiting-title">Ready to Analyze</div>
                  <div className="waiting-text">
                    Click "Extract & Analyze" to begin processing your prescription
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }
        
        .prescription-analyzer {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
        }
        
        .analyzer-header {
          text-align: center;
          margin-bottom: 2.5rem;
          animation: fadeInDown 0.6s ease;
        }
        
        .header-content {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .logo-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .logo-icon {
          font-size: 1.5rem;
        }
        
        .logo-text {
          font-weight: 700;
          color: white;
          font-size: 1.1rem;
          letter-spacing: 0.5px;
        }
        
        .main-title {
          font-size: 2.75rem;
          font-weight: 800;
          color: white;
          margin: 0 0 0.75rem;
          text-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          letter-spacing: -0.5px;
        }
        
        .main-subtitle {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
          font-weight: 400;
        }
        
        .analyzer-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          max-width: 1600px;
          margin: 0 auto;
        }
        
        @media (max-width: 1024px) {
          .analyzer-container {
            grid-template-columns: 1fr;
          }
          .main-title {
            font-size: 2rem;
          }
        }
        
        .panel-card {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          animation: fadeInUp 0.6s ease;
          position: relative;
          overflow: hidden;
        }
        
        .panel-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #667eea, #764ba2);
        }
        
        .card-header {
          margin-bottom: 2rem;
        }
        
        .card-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin: 0 0 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .title-icon {
          font-size: 2rem;
        }
        
        .card-subtitle {
          font-size: 1rem;
          color: #64748b;
          margin: 0;
        }
        
        .error-alert {
          background: linear-gradient(135deg, #fee2e2, #fecaca);
          border: 1px solid #fca5a5;
          color: #991b1b;
          padding: 1rem 1.25rem;
          border-radius: 14px;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          animation: shake 0.5s ease;
          position: relative;
        }
        
        .error-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        
        .error-content {
          flex: 1;
        }
        
        .error-title {
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        
        .error-message {
          font-size: 0.9rem;
          opacity: 0.9;
        }
        
        .error-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          color: #991b1b;
          cursor: pointer;
          padding: 0;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        
        .upload-method-selector {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding: 0.5rem;
          background: #f8fafc;
          border-radius: 14px;
        }
        
        .method-pill {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          border-radius: 10px;
          cursor: pointer;
          border: 2px solid transparent;
          background: white;
          transition: all 0.3s ease;
          font-weight: 600;
          color: #475569;
        }
        
        .method-pill:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        
        .method-pill.active {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border-color: transparent;
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }
        
        .method-icon {
          font-size: 1.5rem;
        }
        
        .method-label {
          font-weight: 700;
        }
        
        .upload-area {
          margin-bottom: 1.5rem;
        }
        
        .upload-dropzone {
          display: block;
          border-radius: 16px;
          border: 3px dashed #cbd5e1;
          padding: 3rem 2rem;
          background: linear-gradient(180deg, #f8fafc, #f1f5f9);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .upload-dropzone:hover {
          border-color: #667eea;
          background: linear-gradient(180deg, #f0f4ff, #e8edff);
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(102, 126, 234, 0.15);
        }
        
        .dropzone-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        
        .upload-icon-large {
          font-size: 4rem;
          animation: float 3s ease-in-out infinite;
        }
        
        .upload-text-primary {
          font-weight: 700;
          font-size: 1.25rem;
          color: #1e293b;
        }
        
        .upload-text-secondary {
          color: #64748b;
          font-size: 1rem;
        }
        
        .upload-specs {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        
        .spec-badge {
          background: white;
          padding: 0.375rem 0.875rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #667eea;
          border: 1px solid #e2e8f0;
        }
        
        .file-input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }
        
        .preview-container {
          animation: fadeIn 0.4s ease;
        }
        
        .preview-frame {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
          position: relative;
          background: #f8fafc;
        }
        
        .preview-image {
          width: 100%;
          height: auto;
          display: block;
        }
        
        .preview-remove {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          border: none;
          color: white;
          font-size: 1.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          line-height: 1;
        }
        
        .preview-remove:hover {
          background: #ef4444;
          transform: rotate(90deg);
        }
        
        .preview-info {
          margin-top: 1rem;
        }
        
        .info-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
        }
        
        .info-badge.success {
          background: linear-gradient(135deg, #d1fae5, #a7f3d0);
          color: #065f46;
          border: 1px solid #6ee7b7;
        }
        
        .badge-icon {
          font-size: 1.1rem;
        }
        
        .actions-section {
          margin-top: 1.5rem;
        }
        
        .btn-analyze {
          width: 100%;
          padding: 1.125rem 2rem;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
        }
        
        .btn-analyze:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(102, 126, 234, 0.5);
        }
        
        .btn-analyze:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .btn-analyze.loading {
          background: linear-gradient(135deg, #94a3b8, #64748b);
        }
        
        .btn-icon {
          font-size: 1.5rem;
        }
        
        .loader-spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        
        .upload-tips {
          margin-top: 1.5rem;
          padding: 1.25rem;
          background: linear-gradient(135deg, #fef3c7, #fde68a);
          border-radius: 14px;
          border: 1px solid #fcd34d;
        }
        
        .tips-title {
          font-weight: 700;
          color: #78350f;
          margin-bottom: 0.75rem;
          font-size: 1rem;
        }
        
        .tips-list {
          margin: 0;
          padding-left: 1.5rem;
          color: #92400e;
        }
        
        .tips-list li {
          margin-bottom: 0.375rem;
          font-size: 0.95rem;
        }
        
        .results-content {
          min-height: 400px;
        }
        
        .empty-state {
          text-align: center;
          padding: 3rem 2rem;
        }
        
        .empty-icon {
          font-size: 5rem;
          opacity: 0.3;
          margin-bottom: 1.5rem;
          animation: float 3s ease-in-out infinite;
        }
        
        .empty-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.75rem;
        }
        
        .empty-text {
          font-size: 1.05rem;
          color: #64748b;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .empty-features {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-width: 300px;
          margin: 0 auto;
        }
        
        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: #f8fafc;
          border-radius: 10px;
          font-weight: 600;
          color: #475569;
        }
        
        .feature-icon {
          color: #10b981;
          font-weight: bold;
        }
        
        .loading-state {
          text-align: center;
          padding: 3rem 2rem;
        }
        
        .loading-animation {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto 2rem;
        }
        
        .pulse-ring {
          position: absolute;
          inset: 0;
          border: 4px solid #667eea;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        
        .pulse-ring.delay-1 {
          animation-delay: 0.4s;
        }
        
        .pulse-ring.delay-2 {
          animation-delay: 0.8s;
        }
        
        .loading-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.75rem;
        }
        
        .loading-text {
          font-size: 1.05rem;
          color: #64748b;
          margin-bottom: 2rem;
        }
        
        .loading-progress {
          max-width: 300px;
          margin: 0 auto;
          height: 6px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }
        
        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          animation: progress 2s ease-in-out infinite;
        }
        
        .waiting-state {
          text-align: center;
          padding: 3rem 2rem;
        }
        
        .waiting-icon {
          font-size: 5rem;
          margin-bottom: 1.5rem;
          animation: pulse-scale 2s ease-in-out infinite;
        }
        
        .waiting-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.75rem;
        }
        
        .waiting-text {
          font-size: 1.05rem;
          color: #64748b;
          line-height: 1.6;
        }
        
        .results-display {
          animation: fadeIn 0.6s ease;
        }
        
        .result-success-banner {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          background: linear-gradient(135deg, #d1fae5, #a7f3d0);
          color: #065f46;
          border-radius: 12px;
          font-weight: 700;
          margin-bottom: 1.5rem;
          border: 1px solid #6ee7b7;
        }
        
        .banner-icon {
          font-size: 1.5rem;
        }
        
        .result-data {
          padding: 1.5rem;
          background: #f8fafc;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes pulse {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          100% {
            transform: scale(1.4);
            opacity: 0;
          }
        }
        
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }
      `}</style>
    </div>
  );
};

export default UploadSection;