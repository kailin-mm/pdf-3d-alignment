import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import apiClient from '../services/api';
import './ProjectHistory.css';

interface ProjectHistoryProps {
  onSelectProject?: (projectId: string) => void;
}

export const ProjectHistory: React.FC<ProjectHistoryProps> = ({ onSelectProject }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getProjects();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId: string) => {
    if (confirm('Are you sure? This cannot be undone.')) {
      try {
        await apiClient.deleteProject(projectId);
        setProjects(projects.filter((p) => p.id !== projectId));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Delete failed');
      }
    }
  };

  const getStatusEmoji = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'processing':
        return '⏳';
      case 'error':
        return '✗';
      default:
        return '•';
    }
  };

  if (loading) return <div className="project-history">Loading projects...</div>;
  if (error) return <div className="project-history error">{error}</div>;

  return (
    <div className="project-history">
      <div className="history-header">
        <h3>📋 Recent Projects</h3>
        {projects.length > 0 && <span className="count">{projects.length}</span>}
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Upload a PDF to get started!</p>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project) => (
            <div key={project.id} className={`project-item status-${project.status}`}>
              <div className="project-info">
                <div className="project-name">
                  <span className="status-emoji">{getStatusEmoji(project.status)}</span>
                  {project.name}
                </div>
                <div className="project-meta">
                  <span className="pdf-file">{project.pdfFileName}</span>
                  <span className="upload-date">
                    {new Date(project.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
                {project.errorMessage && (
                  <div className="error-text">{project.errorMessage}</div>
                )}
              </div>
              <div className="project-actions">
                {project.status === 'completed' && (
                  <button
                    className="view-btn"
                    onClick={() => onSelectProject?.(project.id)}
                  >
                    View
                  </button>
                )}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(project.id)}
                  title="Delete project"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
