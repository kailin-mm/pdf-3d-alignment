import Database from 'sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '../../app.db');

const db = new (Database.verbose()).Database(DB_PATH, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeTables();
  }
});

function initializeTables() {
  db.serialize(() => {
    // Projects table
    db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        uploadedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        filePath TEXT NOT NULL,
        pdfFileName TEXT NOT NULL,
        status TEXT DEFAULT 'processing',
        errorMessage TEXT
      )
    `);

    // Alignments table
    db.run(`
      CREATE TABLE IF NOT EXISTS alignments (
        id TEXT PRIMARY KEY,
        projectId TEXT NOT NULL,
        coordinates TEXT NOT NULL,
        startLat REAL,
        startLng REAL,
        endLat REAL,
        endLng REAL,
        length REAL,
        FOREIGN KEY(projectId) REFERENCES projects(id)
      )
    `);

    // Profiles table
    db.run(`
      CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY,
        alignmentId TEXT NOT NULL,
        horizontal TEXT NOT NULL,
        vertical TEXT NOT NULL,
        FOREIGN KEY(alignmentId) REFERENCES alignments(id)
      )
    `);
  });
}

export default db;
