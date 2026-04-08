import { Router, Request, Response } from 'express';
import db from '../models/database';
import { Alignment, Profile } from '../models/types';

const router = Router();

/**
 * POST /api/export/:projectId
 * Export alignment data in various formats
 */
router.post('/:projectId', (req: Request, res: Response) => {
  const { projectId } = req.params;
  const { format = 'json' } = req.body;

  // Get alignment data
  db.get('SELECT * FROM alignments WHERE projectId = ?', [projectId], (err, alignRow: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!alignRow) {
      return res.status(404).json({ error: 'Alignment not found' });
    }

    const alignment: Alignment = {
      id: alignRow.id,
      projectId: alignRow.projectId,
      coordinates: JSON.parse(alignRow.coordinates),
      startPoint: {
        lat: alignRow.startLat,
        lng: alignRow.startLng,
      },
      endPoint: {
        lat: alignRow.endLat,
        lng: alignRow.endLng,
      },
      length: alignRow.length,
    };

    // Get profile data
    db.get(
      'SELECT * FROM profiles WHERE alignmentId = ?',
      [alignment.id],
      (err, profRow: any) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        if (format === 'csv') {
          res.setHeader('Content-Type', 'text/csv');
          res.setHeader('Content-Disposition', `attachment; filename="alignment-${projectId}.csv"`);
          
          const profile = profRow ? {
            id: profRow.id,
            alignmentId: profRow.alignmentId,
            horizontal: JSON.parse(profRow.horizontal),
            vertical: JSON.parse(profRow.vertical),
          } : null;

          const csv = exportToCSV(alignment, profile);
          res.send(csv);
        } else if (format === 'geojson') {
          res.setHeader('Content-Type', 'application/geo+json');
          res.setHeader(
            'Content-Disposition',
            `attachment; filename="alignment-${projectId}.geojson"`
          );
          
          const geojson = exportToGeoJSON(alignment);
          res.send(JSON.stringify(geojson, null, 2));
        } else {
          // Default JSON
          res.setHeader('Content-Type', 'application/json');
          res.setHeader(
            'Content-Disposition',
            `attachment; filename="alignment-${projectId}.json"`
          );
          
          const profile = profRow ? {
            id: profRow.id,
            alignmentId: profRow.alignmentId,
            horizontal: JSON.parse(profRow.horizontal),
            vertical: JSON.parse(profRow.vertical),
          } : null;

          res.send(
            JSON.stringify(
              {
                project: { id: projectId },
                alignment,
                profile,
              },
              null,
              2
            )
          );
        }
      }
    );
  });
});

function exportToCSV(alignment: Alignment, profile: Profile | null): string {
  let csv = 'Chainage (m),Elevation (m),X,Y,Latitude,Longitude\n';

  if (profile && profile.vertical) {
    for (let i = 0; i < profile.vertical.length; i++) {
      const vPoint = profile.vertical[i];
      const coord = alignment.coordinates[i];

      if (coord) {
        csv += `${vPoint.chainage},${vPoint.value},${coord.x},${coord.y},${coord.y},${coord.x}\n`;
      }
    }
  }

  return csv;
}

function exportToGeoJSON(alignment: Alignment) {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: alignment.coordinates.map((c) => [c.x, c.y, c.z]),
        },
        properties: {
          name: 'Alignment',
          length: alignment.length,
          start: alignment.startPoint,
          end: alignment.endPoint,
        },
      },
    ],
  };
}

export default router;
