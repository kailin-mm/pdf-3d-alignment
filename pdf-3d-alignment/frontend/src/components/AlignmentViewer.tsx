import React, { useEffect, useState } from 'react';
import { Alignment, Profile } from '../types';
import apiClient from '../services/api';
import './AlignmentViewer.css';

interface AlignmentViewerProps {
  alignmentId: string;
}

export const AlignmentViewer: React.FC<AlignmentViewerProps> = ({ alignmentId }) => {
  const [alignment, setAlignment] = useState<Alignment | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const alignData = await apiClient.getAlignment(alignmentId);
        setAlignment(alignData);

        const profData = await apiClient.getProfile(alignmentId);
        setProfile(profData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load alignment');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [alignmentId]);

  if (loading) return <div className="alignment-viewer">Loading...</div>;
  if (error) return <div className="alignment-viewer error">{error}</div>;
  if (!alignment || !profile) return <div className="alignment-viewer">No data available</div>;

  return (
    <div className="alignment-viewer">
      <div className="alignment-header">
        <h2>📊 Alignment & Profile Data</h2>
      </div>

      <div className="alignment-grid">
        <div className="alignment-card">
          <h3>Alignment Summary</h3>
          <dl>
            <dt>Total Length</dt>
            <dd>{alignment.length.toFixed(2)} meters</dd>
            <dt>Start Point</dt>
            <dd>
              {alignment.startPoint.lat.toFixed(6)}°,{' '}
              {alignment.startPoint.lng.toFixed(6)}°
            </dd>
            <dt>End Point</dt>
            <dd>
              {alignment.endPoint.lat.toFixed(6)}°,{' '}
              {alignment.endPoint.lng.toFixed(6)}°
            </dd>
            <dt>Coordinates</dt>
            <dd>{alignment.coordinates.length} points</dd>
          </dl>
        </div>

        <div className="alignment-card">
          <h3>Vertical Profile</h3>
          <div className="profile-chart">
            <svg viewBox="0 0 400 150" className="chart-svg">
              {/* Simplified profile visualization */}
              <polyline
                points={profile.vertical
                  .map(
                    (p, idx) =>
                      `${(idx / profile.vertical.length) * 400},${
                        150 - ((p.value - Math.min(...profile.vertical.map((v) => v.value))) / 30) * 100
                      }`
                  )
                  .join(' ')}
                fill="none"
                stroke="#0066cc"
                strokeWidth="2"
              />
              <path d="M 0 150 L 400 150" stroke="#999" strokeWidth="1" />
            </svg>
            <div className="chart-labels">
              <span>Distance →</span>
              <span>Elevation (m) ↑</span>
            </div>
          </div>
        </div>

        <div className="alignment-card full-width">
          <h3>Profile Points (First 10)</h3>
          <table className="profile-table">
            <thead>
              <tr>
                <th>Chainage (m)</th>
                <th>Elevation (m)</th>
                <th>X Coord</th>
                <th>Y Coord</th>
              </tr>
            </thead>
            <tbody>
              {profile.vertical.slice(0, 10).map((point, idx) => (
                <tr key={idx}>
                  <td>{point.chainage.toFixed(2)}</td>
                  <td>{point.value.toFixed(2)}</td>
                  <td>
                    {profile.horizontal[idx]?.x?.toFixed(2) || '-'}
                  </td>
                  <td>
                    {profile.horizontal[idx]?.y?.toFixed(2) || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
