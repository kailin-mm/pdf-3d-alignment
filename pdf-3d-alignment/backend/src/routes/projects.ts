import { Router, Request, Response } from 'express';
import db from '../models/database';

const router = Router();

/**
 * GET /api/projects
 * List all projects
 */
router.get('/', (req: Request, res: Response) => {
  db.all('SELECT * FROM projects ORDER BY uploadedAt DESC', (err, rows: any[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows || []);
  });
});

/**
 * GET /api/projects/:id
 * Get specific project details
 */
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  db.get('SELECT * FROM projects WHERE id = ?', [id], (err, project: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  });
});

/**
 * DELETE /api/projects/:id
 * Delete a project
 */
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  db.run('DELETE FROM projects WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Project deleted', deletedRows: this.changes });
  });
});

export default router;
