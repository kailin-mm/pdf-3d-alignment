import { Router, Request, Response } from 'express';
import db from '../models/database';
import { Profile } from '../models/types';

const router = Router();

/**
 * GET /api/profiles/:alignmentId
 * Get profile data for an alignment
 */
router.get('/:alignmentId', (req: Request, res: Response) => {
  const { alignmentId } = req.params;

  db.get('SELECT * FROM profiles WHERE alignmentId = ?', [alignmentId], (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const profile: Profile = {
      id: row.id,
      alignmentId: row.alignmentId,
      horizontal: JSON.parse(row.horizontal),
      vertical: JSON.parse(row.vertical),
    };

    res.json(profile);
  });
});

/**
 * Get profile by ID
 */
router.get('/id/:profileId', (req: Request, res: Response) => {
  const { profileId } = req.params;

  db.all('SELECT * FROM profiles', (err, rows: any[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const profile = rows.find((p) => p.id === profileId);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const result: Profile = {
      id: profile.id,
      alignmentId: profile.alignmentId,
      horizontal: JSON.parse(profile.horizontal),
      vertical: JSON.parse(profile.vertical),
    };

    res.json(result);
  });
});

export default router;
