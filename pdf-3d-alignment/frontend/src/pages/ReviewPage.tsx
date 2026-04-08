import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AlignmentViewer } from '../components/AlignmentViewer';
import { Viewer3D } from '../components/Viewer3D';
import { Alignment, Profile, Project } from '../types';
import apiClient from '../services/api';
import '../styles/pages.css';

export const ReviewPage: React.FC = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [alignment, setAlignment] = useState<Alignment | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!projectId) return;

    const loadData = async () => {
      try {
        setLoading(true);

        // Get project
        const proj = await apiClient.getProject(projectId);
        setProject(proj);

        if (proj.status === 'completed') {
          // Get alignment
          const align = await apiClient.getAlignmentByProject(projectId);
          setAlignment(align);

          // Get profile
          const prof = await apiClient.getProfile(align.id);
          setProfile(prof);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [projectId]);

  const handleExport = async (format: 'json' | 'csv' | 'geojson') => {
    if (!projectId) return;
    try {
      const response = await apiClient.exportData(projectId, format);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      const ext = format === 'geojson' ? 'geojson' : format;
      link.setAttribute('download', `alignment-${projectId}.${ext}`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Export failed');
    }
  };

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (error) return <div className="page error"><p>{error}</p></div>;
  if (!project)
    return (
      <div className="page">
        <p>Project not found</p>
        <button onClick={() => navigate('/')}>Back to Upload</button>
      </div>
    );

  if (project.status !== 'completed')
    return (
      <div className="page">
        <div className="status-message">
          <h2>⏳ Processing...</h2>
          <p>Your PDF is being processed. Please check back in a few moments.</p>
          {project.status === 'error' && (
            <p className="error">{project.errorMessage}</p>
          )}
          <button onClick={() => window.location.reload()}>Refresh</button>
        </div>
      </div>
    );

  return (
    <div className="page review-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1>{project.name}</h1>
        <div className="export-buttons">
          <button className="export-btn" onClick={() => handleExport('json')}>
            📥 Export JSON
          </button>
          <button className="export-btn" onClick={() => handleExport('csv')}>
            📥 Export CSV
          </button>
          <button className="export-btn" onClick={() => handleExport('geojson')}>
            📥 Export GeoJSON
          </button>
        </div>
      </div>

      <div className="review-content">
        <div className="section">
          {alignment && <AlignmentViewer alignmentId={alignment.id} />}
        </div>

        <div className="section">
          {alignment && profile && <Viewer3D alignment={alignment} profile={profile} />}
        </div>
      </div>
    </div>
  );
};
