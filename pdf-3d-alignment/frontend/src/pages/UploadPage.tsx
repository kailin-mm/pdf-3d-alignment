import React, { useState } from 'react';
import { UploadPanel } from '../components/UploadPanel';
import { ProjectHistory } from '../components/ProjectHistory';
import '../styles/pages.css';

interface UploadPageProps {
  onProjectCreated?: (projectId: string) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onProjectCreated }) => {
  const [, setRefreshTrigger] = useState(0);

  const handleUploadSuccess = (projectId: string) => {
    setRefreshTrigger((prev) => prev + 1);
    onProjectCreated?.(projectId);
  };

  return (
    <div className="page upload-page">
      <div className="page-container">
        <div className="page-grid">
          <div className="main-content">
            <UploadPanel onUploadSuccess={handleUploadSuccess} />
          </div>
          <aside className="sidebar">
            <ProjectHistory key={`history-${Math.random()}`} onSelectProject={onProjectCreated} />
          </aside>
        </div>
      </div>
    </div>
  );
};
