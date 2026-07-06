'use client';

/**
 * ============================================================================
 * ARCHITECTURE & DESIGN NOTES: ECO-RECEIPT FRONTEND
 * ============================================================================
 * This is the primary user interface, built with React and Next.js App Router.
 * 
 * Key Design Behaviors:
 * 1. Asynchronous Agent Polling: The UI handles the latency inherent to LLM 
 *    generation by providing loading states (the bouncing Leaf icon).
 * 2. Client-Side Rendering: The form dynamically updates with the structured 
 *    JSON payload returned by our backend agent.
 * 3. Glassmorphism Aesthetics: Uses advanced CSS techniques (backdrop-filter)
 *    to create a modern, "vibe coding" aesthetic that feels premium.
 * ============================================================================
 */

import { useState, useRef } from 'react';
import { UploadCloud, Leaf, RefreshCw, Info, AlertTriangle, FileText, ChevronRight } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setResults(null);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const selected = e.dataTransfer.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setResults(null);
      setError(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const analyzeReceipt = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('receipt', file);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to analyze receipt');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setFile(null);
    setPreviewUrl(null);
    setResults(null);
    setError(null);
  };

  return (
    <div className="page-container">
      <header>
        <div className="logo">
          <Leaf className="logo-icon" size={32} />
          <span>EcoReceipt <span className="text-gradient">Agent</span></span>
        </div>
        <a href="https://kaggle.com" target="_blank" rel="noreferrer" className="btn-secondary">
          Kaggle Capstone
        </a>
      </header>

      <main className="main-content">
        <section className="upload-section">
          <div className="glass-panel">
            <h2 style={{ marginBottom: '1rem' }}>Upload Receipt</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Upload a picture of your grocery receipt. Our agent will analyze your items to estimate their carbon footprint and suggest sustainable alternatives.
            </p>

            {!previewUrl ? (
              <div 
                className="dropzone"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleUploadClick}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  style={{ display: 'none' }} 
                />
                <UploadCloud className="dropzone-icon" />
                <h3>Drag & Drop your receipt</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>or click to browse files</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <img src={previewUrl} alt="Receipt preview" className="preview-image" />
                
                {!results && !isLoading && (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" onClick={analyzeReceipt} style={{ flex: 1 }}>
                      Analyze Footprint <ChevronRight size={18} />
                    </button>
                    <button className="btn-secondary" onClick={resetState}>
                      <RefreshCw size={18} />
                    </button>
                  </div>
                )}
                
                {isLoading && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '1rem' }}>
                    <div className="loader"></div>
                    <span>Agent is analyzing...</span>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid #ef4444', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fca5a5' }}>
                <AlertTriangle size={20} />
                <p>{error}</p>
              </div>
            )}
          </div>
        </section>

        <section className="results-section">
          {results ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-panel score-card">
                <div>
                  <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>Total Carbon Footprint</h3>
                  <div className="score-value">
                    {results.totalCo2e} <span className="score-unit">kg CO₂e</span>
                  </div>
                </div>
                <Leaf size={48} style={{ color: 'var(--accent-primary)', opacity: 0.8 }} />
              </div>

              <div className="glass-panel">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={20} className="text-gradient" /> 
                  Item Breakdown
                </h3>
                
                {results.items.length > 0 ? (
                  <div className="item-list">
                    {results.items.map((item, idx) => (
                      <div key={idx} className="item-row">
                        <div style={{ flex: 1 }}>
                          <div className="item-name">{item.name}</div>
                          <div className="item-category">{item.category}</div>
                          {item.sustainableAlternative && (
                            <div className="alternative-text">
                              <Leaf size={12} style={{ display: 'inline', marginRight: '4px' }}/> 
                              Try: {item.sustainableAlternative}
                            </div>
                          )}
                        </div>
                        <div className="item-footprint">
                          <div className="item-co2">{item.co2e} kg</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>No items could be extracted from the receipt.</p>
                )}
              </div>

              <div className="glass-panel vibe-check-box">
                <h3 className="vibe-check-title">
                  <Info size={20} /> Agent Vibe Check
                </h3>
                <p style={{ lineHeight: 1.6, marginTop: '1rem' }}>
                  {results.vibeCheckMessage}
                </p>
              </div>
            </div>
          ) : (
            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '400px', textAlign: 'center', opacity: 0.6 }}>
              <Leaf size={64} style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Ready for Analysis</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
                Upload your receipt to see your environmental impact and get smart, sustainable recommendations from the EcoReceipt Agent.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
