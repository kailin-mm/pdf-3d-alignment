import React, { useState } from 'react';
import apiClient from '../services/api';
import './UploadPanel.css';

interface UploadPanelProps {
  onUploadSuccess?: (projectId: string) => void;
}

export const UploadPanel: React.FC<UploadPanelProps> = ({ onUploadSuccess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [projectName, setProjectName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files) {
      setFile(e.dataTransfer.files[0]);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (!file.name.endsWith('.pdf')) {
      setError('Only PDF files are supported');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      setSuccess('');

      const name = projectName || file.name;
      const response = await apiClient.uploadPDF(file, name);

      setSuccess(`✓ PDF uploaded successfully! Project ID: ${response.data.projectId}`);
      setFile(null);
      setProjectName('');

      if (onUploadSuccess && response.data.projectId) {
        setTimeout(() => onUploadSuccess(response.data.projectId), 500);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="upload-panel">
      <div className="upload-header">
        <h2>📄 Upload PDF Drawing</h2>
        <p>Select an engineering PDF to extract alignment and profile data</p>
      </div>

      <form onSubmit={handleSubmit} className="upload-form">
        <div
          className="drop-zone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {file ? (
            <div className="file-selected">
              ✓ {file.name}
              <button
                type="button"
                className="clear-btn"
                onClick={() => setFile(null)}
              >
                Change
              </button>
            </div>
          ) : (
            <>
              <div className="drop-icon">📥</div>
              <p>Drag and drop your PDF here</p>
              <p className="or">or</p>
              <label className="file-input-label">
                Click to browse
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="file-input"
                />
              </label>
            </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="projectName">Project Name (optional)</label>
          <input
            id="projectName"
            type="text"
            placeholder="e.g., Highway A1 Section 2"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
        </div>

        {error && <div className="error-message">⚠️ {error}</div>}
        {success && <div className="success-message">{success}</div>}

        <button
          type="submit"
          disabled={!file || isLoading}
          className="upload-button"
        >
          {isLoading ? 'Processing...' : 'Upload & Process'}
        </button>
      </form>

      <div className="upload-info">
        <h3>About PDF Upload</h3>
        <ul>
          <li>Supports engineering PDF drawings (A0-A4 size)</li>
          <li>Maximum file size: 50 MB</li>
          <li>Processing usually takes 30-60 seconds</li>
          <li>Best results with clear alignment lines and elevation data</li>
        </ul>
      </div>
    </div>
  );
};
