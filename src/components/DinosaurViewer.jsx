import React, { useState, useEffect } from 'react';
import './DinosaurViewer.css';

const SketchfabViewer = ({ 
  modelId = "ce3b737cbfdc47bb825dfa09db78ecee",
  title = "Handicraft porcelain sheep",
  artist = "xinige",
  autostart = 1,
  transparent = 0,
  autospin = 0.2,
  controls = 1,
  showInfo = true 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Build the Sketchfab embed URL with parameters
  const embedUrl = `https://sketchfab.com/models/${modelId}/embed?` +
    `autostart=${autostart}&` +
    `transparent=${transparent}&` +
    `autospin=${autospin}&` +
    `controls=${controls}&` +
    `ui_theme=dark&` +
    `ui_hint=0&` +
    `ui_inspector=0&` +
    `ui_watermark_link=0&` +
    `ui_watermark=0`;

  const modelPageUrl = `https://sketchfab.com/3d-models/${title.toLowerCase().replace(/\s+/g, '-')}-${modelId}?utm_medium=embed&utm_campaign=share-popup&utm_content=${modelId}`;
  const artistUrl = `https://sketchfab.com/${artist}?utm_medium=embed&utm_campaign=share-popup&utm_content=${modelId}`;

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="sketchfab-viewer-container">
      {/* Header */}
      <div className="viewer-header">
        <div className="header-content">
          <h1>🏺 Jharkhand Traditional Crafts</h1>
          <p>Experience the rich heritage of Jharkhand's traditional handicrafts in 3D</p>
        </div>
        
        <div className="header-controls">
          <button 
            className="home-btn"
            onClick={() => window.location.href = '/'}
            title="Back to Jharkhand Tourism"
          >
            🏠 Home
          </button>
          
          <button 
            className="fullscreen-btn"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
          >
            {isFullscreen ? '📱' : '🖥️'} Fullscreen
          </button>
        </div>
      </div>

      {/* 3D Model Viewer */}
      <div className="sketchfab-embed-wrapper">
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading 3D Model...</p>
            <p className="loading-tip">Discover Jharkhand's craftsmanship traditions!</p>
          </div>
        )}
        
        <iframe 
          title={title}
          frameBorder="0" 
          allowFullScreen 
          mozallowfullscreen="true" 
          webkitallowfullscreen="true" 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          xr-spatial-tracking="true"
          execution-while-out-of-viewport="true"
          execution-while-not-rendered="true" 
          web-share="true"
          src={embedUrl}
          onLoad={() => setIsLoading(false)}
          className="sketchfab-iframe"
        />
      </div>

      {/* Model Information */}
      {showInfo && (
        <div className="model-info">
          <div className="info-content">
            <h3>
              <a 
                href={modelPageUrl} 
                target="_blank" 
                rel="nofollow noopener noreferrer"
                className="model-link"
              >
                {title}
              </a>
            </h3>
            <p>
              Created by{' '}
              <a 
                href={artistUrl} 
                target="_blank" 
                rel="nofollow noopener noreferrer"
                className="artist-link"
              >
                {artist}
              </a>
              {' '}on{' '}
              <a 
                href="https://sketchfab.com?utm_medium=embed&utm_campaign=share-popup&utm_content=ce3b737cbfdc47bb825dfa09db78ecee" 
                target="_blank" 
                rel="nofollow noopener noreferrer"
                className="sketchfab-link"
              >
                Sketchfab
              </a>
            </p>
          </div>
          
          <div className="interaction-guide">
            <h4>🎮 How to Interact:</h4>
            <ul>
              <li>🖱️ <strong>Left Click + Drag:</strong> Rotate the model</li>
              <li>🔄 <strong>Scroll:</strong> Zoom in and out</li>
              <li>🖱️ <strong>Right Click + Drag:</strong> Pan around</li>
              <li>📱 <strong>Touch:</strong> Pinch to zoom, drag to rotate</li>
            </ul>
          </div>
        </div>
      )}

      {/* Cultural Context */}
      <div className="cultural-context">
        <div className="context-card">
          <h3>🏛️ Jharkhand's Artistic Heritage</h3>
          <p>
            Jharkhand is renowned for its rich tradition of handicrafts, including pottery, 
            metalwork, wood carving, and textile arts. These crafts represent centuries of 
            cultural heritage passed down through generations of skilled artisans.
          </p>
          
          <div className="heritage-highlights">
            <div className="highlight-item">
              <span className="highlight-icon">🏺</span>
              <div>
                <h4>Traditional Pottery</h4>
                <p>Terracotta and clay work with tribal motifs</p>
              </div>
            </div>
            
            <div className="highlight-item">
              <span className="highlight-icon">🔨</span>
              <div>
                <h4>Metal Crafts</h4>
                <p>Dokra art and traditional metalwork</p>
              </div>
            </div>
            
            <div className="highlight-item">
              <span className="highlight-icon">🪵</span>
              <div>
                <h4>Wood Carving</h4>
                <p>Intricate wooden sculptures and furniture</p>
              </div>
            </div>
            
            <div className="highlight-item">
              <span className="highlight-icon">🧵</span>
              <div>
                <h4>Textiles</h4>
                <p>Handwoven fabrics and tribal patterns</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SketchfabViewer;
