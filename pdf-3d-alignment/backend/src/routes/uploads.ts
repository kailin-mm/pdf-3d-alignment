import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';
import pdfUpload from '../middleware/upload';
import { PDFExtractor } from '../services/pdfExtractor';
import { AlignmentDetector } from '../services/alignmentDetector';
import { ProfileGenerator } from '../services/profileGenerator';
import { GeoReferencer } from '../services/geoReferencer';
import db from '../models/database';
import { Project, Alignment } from '../models/types';

const router = Router();

/**
 * POST /api/upload
 * Upload a PDF file and start processing
 */
router.post('/upload', pdfUpload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const projectId = uuidv4();
    const pdfPath = req.file.path;
    const pageDir = path.join(__dirname, `../../uploads/pages-${projectId}`);

    // Create project record
    const project: Project = {
      id: projectId,
      name: req.body.name || req.file.originalname,
      uploadedAt: new Date(),
      filePath: pdfPath,
      pdfFileName: req.file.originalname,
      status: 'processing',
    };

    // Insert into database
    db.run(
      `INSERT INTO projects (id, name, uploadedAt, filePath, pdfFileName, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        project.id,
        project.name,
        project.uploadedAt.toISOString(),
        project.filePath,
        project.pdfFileName,
        project.status,
      ],
      (err) => {
        if (err) {
          console.error('Database insert error:', err);
        }
      }
    );

    // Start async PDF processing
    processPDF(projectId, pdfPath, pageDir).catch((error) => {
      console.error('PDF processing error:', error);
      db.run(
        `UPDATE projects SET status = 'error', errorMessage = ? WHERE id = ?`,
        [error.message, projectId]
      );
    });

    res.json({
      success: true,
      projectId,
      message: 'PDF accepted for processing',
    });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Upload failed',
    });
  }
});

/**
 * Process PDF asynchronously
 */
async function processPDF(
  projectId: string,
  pdfPath: string,
  pageDir: string
): Promise<void> {
  try {
    // Create page directory
    if (!fs.existsSync(pageDir)) {
      fs.mkdirSync(pageDir, { recursive: true });
    }

    // Extract pages
    console.log(`[${projectId}] Extracting PDF pages...`);
    const pages = await PDFExtractor.extractPages(pdfPath, pageDir);
    console.log(`[${projectId}] Extracted ${pages.length} pages`);

    // Process first page for alignment (simplified)
    if (pages.length > 0) {
      console.log(`[${projectId}] Detecting alignment...`);
      const coordinates = await AlignmentDetector.detectAlignment(pages[0].imagePath);

      // Geo-reference the alignment
      console.log(`[${projectId}] Geo-referencing alignment...`);
      const geoReferencedCoords = GeoReferencer.geoReference(coordinates, {
        originLat: 51.5074,
        originLng: -0.1278,
        rotationDegrees: 45,
      });

      // Create alignment record
      const alignmentId = uuidv4();
      const alignment: Alignment = {
        id: alignmentId,
        projectId,
        coordinates: geoReferencedCoords,
        startPoint: {
          lat: geoReferencedCoords[0].y,
          lng: geoReferencedCoords[0].x,
        },
        endPoint: {
          lat: geoReferencedCoords[geoReferencedCoords.length - 1].y,
          lng: geoReferencedCoords[geoReferencedCoords.length - 1].x,
        },
        length: geoReferencedCoords.length * 10, // Simplified
      };

      // Insert alignment into database
      db.run(
        `INSERT INTO alignments (id, projectId, coordinates, startLat, startLng, endLat, endLng, length)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          alignment.id,
          alignment.projectId,
          JSON.stringify(alignment.coordinates),
          alignment.startPoint.lat,
          alignment.startPoint.lng,
          alignment.endPoint.lat,
          alignment.endPoint.lng,
          alignment.length,
        ]
      );

      // Generate profiles
      console.log(`[${projectId}] Generating profiles...`);
      const profiles = ProfileGenerator.generateProfiles(alignment);

      // Insert profiles into database
      db.run(
        `INSERT INTO profiles (id, alignmentId, horizontal, vertical)
         VALUES (?, ?, ?, ?)`,
        [
          profiles.id,
          profiles.alignmentId,
          JSON.stringify(profiles.horizontal),
          JSON.stringify(profiles.vertical),
        ]
      );

      console.log(`[${projectId}] Processing complete!`);
    }

    // Update project status
    db.run(`UPDATE projects SET status = 'completed' WHERE id = ?`, [projectId]);
  } catch (error) {
    console.error('PDF processing error:', error);
    throw error;
  }
}

export default router;
