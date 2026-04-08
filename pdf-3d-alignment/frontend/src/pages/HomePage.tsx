import React from 'react';
import '../styles/main.css';

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>PDF to 3D Alignment</h1>
        <p>Turn engineering PDFs into road, viaduct, and track alignments with profiles and 3D visualization.</p>
        <div className="hero-features">
          <div className="feature">
            <span className="icon">📄</span>
            <h3>PDF Upload</h3>
            <p>Upload engineering drawings</p>
          </div>
          <div className="feature">
            <span className="icon">🔍</span>
            <h3>Auto Extract</h3>
            <p>Automatic alignment detection</p>
          </div>
          <div className="feature">
            <span className="icon">📊</span>
            <h3>Profiles</h3>
            <p>Horizontal & vertical profiles</p>
          </div>
          <div className="feature">
            <span className="icon">🎯</span>
            <h3>3D View</h3>
            <p>Interactive visualization</p>
          </div>
        </div>
      </section>
    </div>
  );
};
