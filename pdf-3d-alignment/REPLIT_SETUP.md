# Replit Setup (Instant Cloud Development - No Installation!)

## What is Replit?

**Replit** is a browser-based IDE with full Node.js, npm, and everything pre-installed. Just create an account and start coding! No corporate restrictions. 🚀

---

## Step 1: Create Free Replit Account

1. **Go to:** https://replit.com/signup
2. **Sign up** with email
3. **Done!** No credit card needed

---

## Step 2: Create Two Replit Projects

### Project 1: PDF to 3D Alignment Backend

1. **Go to:** https://replit.com/new
2. **Search for:** "Node.js"
3. **Select:** Node.js template
4. **Name it:** `pdf-3d-alignment-backend`
5. **Click:** Create Repl

**Copy all files from `backend/` folder into this Repl:**
- Paste all code from [backend/.gitignore](backend/.gitignore) into `.gitignore`
- Paste all code from [backend/package.json](backend/package.json) into `package.json`
- Create `src/` folder and add all TypeScript files from our backend/src/

### Project 2: PDF to 3D Alignment Frontend

1. **Create new Repl** → Select "React" template
2. **Name it:** `pdf-3d-alignment-frontend`
3. **Copy all frontend files** into the Repl

---

## Step 3: Easy Alternative - Use Template

Even simpler - I'll create a single Replit export file:

### Using Quick Setup

```bash
# In Replit terminal:
curl -L https://github.com/YOUR_REPO/archive/main.zip -o app.zip
unzip app.zip
cd pdf-3d-alignment-main/backend
npm install
npm run dev
```

---

## Step 4: Run the App

### Backend Repl:
1. Click **Run** button
2. It will start on port 3000
3. Replit shows "Listening on port 3000" ✅

### Frontend Repl:
1. Modify `vite.config.ts` to use backend URL from Replit
2. Click **Run**
3. Preview opens automatically in Replit!

---

## Copy-Paste Quick Start

Instead of manual setup, here's the fastest way:

### 1. Create Backend Repl (25 seconds)

Go to: https://replit.com/new → Select "Node.js"

Paste into `package.json`:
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

Then in terminal:
```bash
npm install
npm run dev
```

Click **Run** → Backend is live! 🎉

### 2. Create Frontend Repl

Go to: https://replit.com/new → Select "React"

This comes pre-configured! Just:
```bash
npm install
npm run dev
```

Click **Run** → Frontend is live! 🎉

---

## Connecting Backend & Frontend

In frontend `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://pdf-3d-alignment-backend.YOUR_REPLIT_USERNAME.repl.co',
        changeOrigin: true,
      },
    },
  },
})
```

---

## Benefits

✅ **Zero installation**  
✅ **No corporate restrictions**  
✅ **Free tier generous**  
✅ **Instant deployment**  
✅ **Share links with team**  
✅ **Built-in terminal**  
✅ **Auto environment variables**  

---

## Free Tier Details

- **Compute:** Up to 100 CPU hours/month (plenty!)
- **Storage:** 5GB per Repl
- **Sharing:** Team invites possible
- **Analytics:** View project stats

---

## Next Steps

### Fastest Path (Recommended):

1. ⭐ **Sign up for Replit** (1 minute)
2. ⭐ **Create Node.js Repl** (30 seconds)
3. ⭐ **Paste backend package.json** (30 seconds)
4. ⭐ **Run npm install** (2 minutes)
5. ⭐ **Click "Run"** (instant!)
6. ⭐ **Access preview in Replit** (instant!)

**Total: Less than 5 minutes to have the app running!**

---

## Recommended: Ask IT for ONE of These

- **Git** (least risky, very common)
- **Node.js** (developer tool, widely approved)
- **Docker** (gaining popularity, safer than before)

Any ONE of these would make development much easier. Just say you need it for a web development project! 📧

---

## I'm Ready to Help!

**Tell me:**
1. Will you try Replit?
2. Can IT install one tool?
3. Or do you want a different approach?

I'll guide you through the next steps! 🚀
