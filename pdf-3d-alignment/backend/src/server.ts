import express, { Express } from 'express';
import cors from 'cors';
import path from 'path';
import 'dotenv/config';

// Import routes
import uploadRoutes from './routes/uploads';
import projectRoutes from './routes/projects';
import alignmentRoutes from './routes/alignments';
import profileRoutes from './routes/profiles';
import exportRoutes from './routes/exports';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../public')));

// Routes
app.post('/api/upload', uploadRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/alignments', alignmentRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/export', exportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PDF to 3D Alignment API is running' });
});

// Error handling middleware
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error('Error:', err);
    res.status(500).json({
      error: err.message || 'Internal server error',
    });
  }
);

// Start server
app.listen(PORT, () => {
  console.log(`
🚀 PDF to 3D Alignment API
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server running on http://localhost:${PORT}
API docs: http://localhost:${PORT}/api/health
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
});

export default app;
