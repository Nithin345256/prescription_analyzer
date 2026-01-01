import { useState } from "react";
import Header from './components/Header';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import ResultsSection from './components/ResultsSection';
import Disclaimer from './components/Disclaimer';

export default function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [prescriptionText, setPrescriptionText] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const clearError = () => setError('');

  const handleAnalyze = async (file) => {
    setIsLoading(true);
    setError('');
    setPrescriptionText('');
    setAnalysisResult('');

    try {
      // Convert image to base64
      const base64Image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Call Claude API for OCR and analysis
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: file.type,
                    data: base64Image,
                  },
                },
                {
                  type: 'text',
                  text: `You are a medical prescription analysis assistant. Please analyze this prescription image and provide:

1. **Extracted Text**: First, extract and transcribe all visible text from the prescription.

2. **Medical Analysis** (in ${selectedLanguage}): Provide detailed guidance including:
   - List of all medications with dosages and frequency
   - Purpose of each medication
   - Important warnings or side effects
   - Drug interactions to be aware of
   - Dietary recommendations
   - When to take each medication (timing)
   - What to avoid while on these medications

Format your response clearly with sections. Be thorough but easy to understand for patients.`,
                },
              ],
            },
          ],
        }),
      });

      const data = await response.json();
      
      if (data.content && data.content[0]) {
        const fullResponse = data.content[0].text;
        
        // Split response into extracted text and analysis
        const sections = fullResponse.split(/\*\*Medical Analysis\*\*/i);
        
        if (sections.length > 1) {
          const extracted = sections[0].replace(/\*\*Extracted Text\*\*:?/i, '').trim();
          const analysis = sections[1].trim();
          
          setPrescriptionText(extracted);
          setAnalysisResult(analysis);
        } else {
          // If no clear split, show everything as analysis
          setAnalysisResult(fullResponse);
        }
      } else {
        throw new Error('Invalid response from API');
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Failed to analyze prescription. Please try again or check your image quality.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header />
      <Hero />

      <div className="main-layout">
        <main className="main-content">
          {/* Mobile-only summary (appears above upload on small screens) */}
          <div className="mobile-summary" aria-hidden={false}>
            <div className="mobile-card">
              <div className="card-inner">
                <div className="brand-row">
                  <div className="brand-left">
                    <div className="brand-logo">🏥</div>
                    <div className="brand-texts">
                      <div className="brand-title">MedScan AI</div>
                      <div className="brand-sub">Prescription Analyzer</div>
                    </div>
                  </div>
                  <div className="badge">HIPAA</div>
                </div>

                <div className="controls-row">
                  <div className="lang-control">
                    <label className="form-label">Analysis Language</label>
                    <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} className="form-select">
                      <option>English</option>
                      <option>हिंदी (Hindi)</option>
                      <option>தமிழ் (Tamil)</option>
                      <option>తెలుగు (Telugu)</option>
                      <option>ಕನ್ನಡ (Kannada)</option>
                      <option>മലയാളം (Malayalam)</option>
                      <option>বাংলা (Bengali)</option>
                      <option>मराठी (Marathi)</option>
                      <option>ગુજરાતી (Gujarati)</option>
                      <option>ਪੰਜਾਬੀ (Punjabi)</option>
                    </select>
                  </div>

                  <div className="quick-compact">
                    <h4>Quick Steps</h4>
                    <ol>
                      <li>Upload or capture prescription</li>
                      <li>Click "Extract & Analyze"</li>
                      <li>Review results & download</li>
                    </ol>
                  </div>
                </div>

                <div className="tip-compact">
                  <div className="tip-icon">💡</div>
                  <div>
                    <div className="tip-title">Pro Tip</div>
                    <div className="tip-text">Use good lighting and align the prescription within the frame for best OCR accuracy.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <UploadSection
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            error={error}
            clearError={clearError}
          />
          
          <ResultsSection
            prescriptionText={prescriptionText}
            analysisResult={analysisResult}
          />
        </main>
      </div>

      <Disclaimer />

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .app-container {
          min-height: 100vh;
          background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
        }
        
        .main-layout {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 1.5rem 3rem;
          display: flex;
          gap: 2rem;
          flex-direction: column;
          align-items: stretch;
        }

        .main-content {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
  .mobile-summary { display: block; }
  .mobile-card { background: white; border-radius: 12px; padding: 1rem; box-shadow: 0 8px 24px rgba(2,6,23,0.06); border:1px solid rgba(15,23,42,0.04); margin-bottom: 1rem; }
  .mobile-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:0.6rem; }
  .brand-mobile { display:flex; gap:0.6rem; align-items:center; }
  .brand-logo { width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; background: linear-gradient(135deg,#0ea5e9,#8b5cf6); color:white; font-weight:700; }
  .brand-title { font-weight:800; color:#0f172a; }
  .brand-sub { color:#64748b; font-size:0.9rem; }
  .mobile-form { margin-bottom:0.6rem; }
  .mobile-form .form-select { width:100%; padding:0.5rem; border-radius:8px; border:1px solid #e6eef8; }
  .quick-compact { margin-bottom:0.6rem; color:#334155; }
  .quick-compact h4 { margin:0 0 0.25rem 0; }
  .tip-compact { display:flex; gap:0.6rem; align-items:flex-start; background:#fff7ed; padding:0.6rem; border-radius:8px; }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}