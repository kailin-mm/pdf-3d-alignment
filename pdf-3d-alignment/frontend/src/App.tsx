import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { UploadPage } from './pages/UploadPage';
import { ReviewPage } from './pages/ReviewPage';
import './styles/main.css';

function App() {
  const navigate = useNavigate();

  const handleProjectCreated = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="logo">📐</span> PDF to 3D Alignment
          </h1>
          <nav className="app-nav">
            <a href="/" className="nav-link">Home</a>
            <a href="/upload" className="nav-link">Upload</a>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage onProjectCreated={handleProjectCreated} />} />
          <Route path="/project/:projectId" element={<ReviewPage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>PDF to 3D Alignment MVP • © 2026</p>
      </footer>
    </div>
  );
}

export default App;
