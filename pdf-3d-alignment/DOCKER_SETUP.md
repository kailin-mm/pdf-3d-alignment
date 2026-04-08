# Docker Setup Guide (No Node.js Required!)

## Prerequisites

You only need **Docker Desktop** installed. To check if you have it:

```powershell
docker --version
docker-compose --version
```

If not installed, **ask your IT department** for Docker Desktop (it's typically approved for developers).

---

## Running the App with Docker

### Step 1: Navigate to Project Directory

```powershell
cd "C:\Users\TAY104057\OneDrive - Mott MacDonald\Projects\pdf-3d-alignment"
```

### Step 2: Build and Start Docker Containers

```powershell
docker-compose up --build
```

First run will take 2-5 minutes as it downloads and builds the containers.

**Expected Output:**
```
pdf-3d-backend    | 🚀 PDF to 3D Alignment API
pdf-3d-backend    | Server running on http://localhost:3000
pdf-3d-frontend   | Successfully built...
```

### Step 3: Open in Browser

Go to: **http://localhost:5173**

You'll see the app running! 🎉

---

## Useful Docker Commands

### Stop the App
```powershell
docker-compose down
```

### View Logs
```powershell
docker-compose logs -f backend    # Backend logs
docker-compose logs -f frontend   # Frontend logs
```

### Rebuild After Code Changes
```powershell
docker-compose up --build
```

### Remove All Containers (Clean Slate)
```powershell
docker-compose down -v
```

---

## File Structure

```
pdf-3d-alignment/
├── docker-compose.yml         # Orchestrates both services
├── .dockerignore               # Files to skip in Docker build
├── backend/
│   ├── Dockerfile             # Backend container config
│   ├── package.json
│   ├── src/
│   └── uploads/               # PDF storage
├── frontend/
│   ├── Dockerfile             # Frontend container config  
│   ├── nginx.conf             # Web server config
│   ├── package.json
│   └── src/
└── uploads/                   # Shared upload directory
```

---

## How It Works

**Docker Multi-Step Build:**

1. **Backend Container:**
   - Runs Node.js 18 Alpine Linux
   - Installs dependencies from `package.json`
   - Compiles TypeScript → JavaScript
   - Starts Express server on port 3000

2. **Frontend Container:**
   - Builds React app with Vite
   - Serves with Nginx web server
   - Proxies `/api/` calls to backend
   - Runs on port 5173

3. **Networking:**
   - Both containers on same Docker network
   - Frontend can call backend at `http://backend:3000`

---

## Troubleshooting

### "Docker daemon is not running"
- Start Docker Desktop from your applications menu

### "Port 5173 already in use"
```powershell
docker-compose down
# Wait 10 seconds
docker-compose up --build
```

### "Build failed: npm ERR!"
```powershell
docker-compose down -v
docker system prune
docker-compose up --build
```

### View Container Logs
```powershell
docker ps                          # See running containers
docker logs pdf-3d-backend         # View backend logs
docker logs pdf-3d-frontend        # View frontend logs
```

---

## Pushing to GitHub (Optional)

If you want to enable GitHub Codespaces access later:

```powershell
cd "C:\Users\TAY104057\OneDrive - Mott MacDonald\Projects\pdf-3d-alignment"
git init
git add .
git commit -m "Initial commit: PDF to 3D Alignment MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pdf-3d-alignment.git
git push -u origin main
```

Then in GitHub: Settings → Codespaces to enable cloud development.

---

## Next Steps

1. ✅ Install Docker Desktop (if needed)
2. ✅ Run `docker-compose up --build`
3. ✅ Visit http://localhost:5173
4. ✅ Test the app!

---

**No Node.js installation needed - Docker handles everything!** 🐳
