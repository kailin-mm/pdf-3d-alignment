import { Router, Request, Response } from 'express';
import db from '../models/database';
import { Alignment } from '../models/types';

const router = Router();

/**
 * GET /api/alignments/:projectId
 * Get alignment data for a project
 */
router.get('/:projectId', (req: Request, res: Response) => {
  const { projectId } = req.params;

  db.get('SELECT * FROM alignments WHERE projectId = ?', [projectId], (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Alignment not found' });
    }

    const alignment: Alignment = {
      id: row.id,
      projectId: row.projectId,
      coordinates: JSON.parse(row.coordinates),
      startPoint: {
        lat: row.startLat,
        lng: row.startLng,
      },
      endPoint: {
        lat: row.endLat,
        lng: row.endLng,
      },
      length: row.length,
    };

    res.json(alignment);
  });
});

/**
 * Get alignment by ID
 */
router.get('/id/:alignmentId', (req: Request, res: Response) => {
  const { alignmentId } = req.params;

  db.get('SELECT * FROM alignments WHERE id = ?', [alignmentId], (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Alignment not found' });
    }

    const alignment: Alignment = {
      id: row.id,
      projectId: row.projectId,
      coordinates: JSON.parse(row.coordinates),
      startPoint: {
        lat: row.startLat,
        lng: row.startLng,
      },
      endPoint: {
        lat: row.endLat,
        lng: row.endLng,
      },
      length: row.length,
    };

    res.json(alignment);
  });
});

export default router;
