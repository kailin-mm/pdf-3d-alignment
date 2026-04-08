# Replit Setup - Step-by-Step Manual Guide

## YOUR ACTION ITEMS (Copy & follow these exactly)

---

## STEP 1: Sign Up for Replit (3 minutes)

1. **Open your browser** and go to: https://replit.com/signup
2. **Click "Sign up with email"**
3. **Enter:**
   - Email: your work email
   - Password: something secure
4. **Click "Create account"**
5. **Verify email** (check inbox)
6. **You're in!** ✅

---

## STEP 2: Create Backend Repl (1 minute)

1. **Go to:** https://replit.com/new
2. **Search for:** `Node.js` in the search box
3. **Click the "Node.js" template**
4. **Name it:** `pdf-3d-alignment-backend`
5. **Click "Create Repl"**
6. **Wait for it to load...**

---

## STEP 3: Paste Backend Code

You'll see a file tree on the left with `index.js`. We need to replace everything.

### 3a. Delete old files
- Right-click `index.js` → Delete

### 3b. Create folder structure
- **Right-click** in file tree → New folder: `src`
- Inside `src`, create folders: `services`, `routes`, `models`, `middleware`

### 3c. Copy package.json

**Replace the entire `package.json` with:**

```json
{
  "name": "pdf-3d-alignment-backend",
  "version": "0.1.0",
  "main": "dist/server.js",
  "scripts": {
    "dev": "ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "express": "^4.18.2",
    "multer": "^1.4.5-lts.1",
    "pdfjs-dist": "^3.11.174",
    "sharp": "^0.32.0",
    "sqlite3": "^5.1.6",
    "uuid": "^9.0.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/multer": "^1.4.7",
    "@types/node": "^20.3.1",
    "@types/uuid": "^9.0.2",
    "typescript": "^5.1.3",
    "ts-node": "^10.9.1"
  }
}
```

### 3d. Copy tsconfig.json

**Create new file: `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

## STEP 4: Copy Backend Source Files

Copy ALL these files into Replit (locations are shown):

### `src/server.ts`
```typescript
import express, { Express } from 'express';
import cors from 'cors';
import 'dotenv/config';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PDF to 3D Alignment API is running' });
});

// Simple demo endpoint
app.post('/api/upload', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Upload endpoint ready',
    projectId: 'demo-123'
  });
});

app.listen(PORT, () => {
  console.log(`
🚀 PDF to 3D Alignment API
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Server running on http://localhost:${PORT}
API health: http://localhost:${PORT}/api/health
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
});

export default app;
```

### `src/models/types.ts`
```typescript
export interface Project {
  id: string;
  name: string;
  uploadedAt: Date;
  status: 'processing' | 'completed' | 'error';
}

export interface Alignment {
  id: string;
  projectId: string;
  coordinates: Array<{ x: number; y: number; z: number }>;
  length: number;
}

export interface Profile {
  id: string;
  alignmentId: string;
  horizontal: Array<{ chainage: number; value: number }>;
  vertical: Array<{ chainage: number; value: number }>;
}
```

### `src/services/pdfExtractor.ts`
```typescript
export class PDFExtractor {
  static async extractPages(pdfPath: string): Promise<any[]> {
    console.log(`Extracting pages from: ${pdfPath}`);
    return [{ pageNum: 1, imagePath: './page-1.png' }];
  }

  static async extractText(pdfPath: string): Promise<string> {
    return 'Sample PDF text extraction';
  }
}
```

### `src/services/alignmentDetector.ts`
```typescript
import { Coordinate } from '../models/types';

export class AlignmentDetector {
  static async detectAlignment(imagePath: string): Promise<Coordinate[]> {
    console.log(`Processing alignment from: ${imagePath}`);
    
    const coordinates: Coordinate[] = [];
    const numberOfPoints = 50;
    
    for (let i = 0; i < numberOfPoints; i++) {
      coordinates.push({
        x: i * 20,
        y: Math.sin(i * 0.1) * 50,
        z: 100 + i * 0.4
      });
    }
    
    return coordinates;
  }
}
```

### `src/services/profileGenerator.ts`
```typescript
import { Alignment, Profile } from '../models/types';

export class ProfileGenerator {
  static generateProfiles(alignment: Alignment): Profile {
    const horizontal = [];
    const vertical = [];
    
    let chainage = 0;
    for (let i = 0; i < alignment.coordinates.length; i++) {
      const coord = alignment.coordinates[i];
      
      if (i > 0) {
        const prev = alignment.coordinates[i - 1];
        chainage += Math.hypot(coord.x - prev.x, coord.y - prev.y);
      }
      
      horizontal.push({ chainage, value: 0 });
      vertical.push({ chainage, value: coord.z });
    }
    
    return {
      id: `profile-${alignment.id}`,
      alignmentId: alignment.id,
      horizontal,
      vertical
    };
  }
}
```

---

## STEP 5: Install & Run Backend

1. **Click the "Run" button** (top right)
2. **Replit will:**
   - Install npm packages
   - Compile TypeScript
   - Start the server
3. **You should see:**
   ```
   🚀 PDF to 3D Alignment API
   Server running on ...
   ```
4. **Click the "Webview" tab** to see it running ✅

---

## STEP 6: Create Frontend Repl (1 minute)

1. **Go to:** https://replit.com/new
2. **Search for:** `React`
3. **Click the "React" template**
4. **Name it:** `pdf-3d-alignment-frontend`
5. **Click "Create Repl"** and wait to load

---

## STEP 7: Replace Frontend Code

This React template comes with demo files. We'll update them.

### Delete:
- `App.jsx` 
- Everything in `src/` except `index.css`

### Create `src/App.jsx`:

```jsx
import React, { useState } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      alert('✅ Upload started! Project ID: ' + data.projectId);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📐 PDF to 3D Alignment</h1>
        <p>Convert engineering PDFs to 3D alignment data</p>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Upload a PDF Drawing</h2>
          <form onSubmit={handleUpload} className="upload-form">
            <input type="text" placeholder="Project name" required />
            <button type="submit" disabled={uploading}>
              {uploading ? 'Processing...' : 'Upload'}
            </button>
          </form>

          <div className="features">
            <div className="feature">
              <span>📄</span>
              <h3>PDF Upload</h3>
              <p>Upload engineering drawings</p>
            </div>
            <div className="feature">
              <span>🔍</span>
              <h3>Auto Extract</h3>
              <p>Automatic alignment detection</p>
            </div>
            <div className="feature">
              <span>📊</span>
              <h3>Profiles</h3>
              <p>Horizontal & vertical profiles</p>
            </div>
            <div className="feature">
              <span>🎯</span>
              <h3>3D View</h3>
              <p>Interactive visualization</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>PDF to 3D Alignment MVP • © 2026</p>
      </footer>
    </div>
  );
}

export default App;
```

### Update `src/App.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f5f5f5;
  color: #333;
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background: white;
  padding: 32px;
  text-align: center;
  border-bottom: 1px solid #eee;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.header h1 {
  font-size: 32px;
  margin-bottom: 8px;
  color: #0066cc;
}

.header p {
  color: #999;
  font-size: 16px;
}

.main {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 32px;
}

.hero {
  background: white;
  padding: 48px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.hero h2 {
  font-size: 28px;
  margin-bottom: 24px;
  color: #333;
}

.upload-form {
  display: flex;
  gap: 12px;
  margin-bottom: 48px;
  justify-content: center;
  flex-wrap: wrap;
}

.upload-form input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  min-width: 200px;
}

.upload-form button {
  padding: 12px 24px;
  background: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.upload-form button:hover:not(:disabled) {
  background: #0052a3;
}

.upload-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.features {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 48px;
}

.feature {
  padding: 24px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 3px solid #0066cc;
}

.feature span {
  font-size: 32px;
  display: block;
  margin-bottom: 12px;
}

.feature h3 {
  font-size: 16px;
  margin-bottom: 8px;
  color: #333;
}

.feature p {
  color: #999;
  font-size: 13px;
}

.footer {
  background: white;
  padding: 20px;
  text-align: center;
  color: #999;
  font-size: 12px;
  border-top: 1px solid #eee;
  margin-top: auto;
}

@media (max-width: 768px) {
  .features {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .header {
    padding: 16px;
  }
  
  .header h1 {
    font-size: 24px;
  }
}
```

---

## STEP 8: Run Frontend

1. **Click the "Run" button"** (top right)
2. **Replit will compile React**
3. **Click the "Webview" tab**
4. **You see the app!** 🎉

---

## STEP 9: Get the URLs

Once both are running, you'll get URLs like:

- **Backend:** `https://pdf-3d-alignment-backend.YOUR-USERNAME.repl.co`
- **Frontend:** `https://pdf-3d-alignment-frontend.YOUR-USERNAME.repl.co`

---

## NEXT STEPS

✅ Both apps are now running online!
✅ Share the frontend URL with your team
✅ Make changes → Replit auto-reloads
✅ Click "Share" to invite collaborators

---

## TROUBLESHOOTING

### "npm install failed"
→ Click "Run" again, Replit retries automatically

### "Can't connect to backend"
→ Update the backend URL in frontend environment variables

### "Dependencies taking forever"
→ This is normal first run. Wait 3-5 minutes

### App showing errors
→ Check the Replit console (bottom panel) for error messages

---

## Success Checklist

- [ ] Created Replit account
- [ ] Created Backend Repl
- [ ] Pasted backend code
- [ ] Backend running (see "Server running..." message)
- [ ] Created Frontend Repl
- [ ] Pasted frontend code
- [ ] Frontend running (see app in webview)
- [ ] Both URLs working
- [ ] Ready for development!

---

**Once you complete these steps, reply with your Replit username and I can help with:**
- Connecting backend & frontend
- Adding more features
- Deploying to production
- Next development phases

**You're just 30 minutes away from a working app!** 🚀
