# Setup & Installation Guide

## Prerequisites

- **Node.js** 18 or higher ([Download](https://nodejs.org))
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

## Project Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 3. Configure Environment

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
# Edit .env as needed (default settings work for local development)
```

## Running the Application

### Development Mode (Two Terminal Windows)

**Terminal 1 - Start Backend API (port 3000):**
```bash
cd backend
npm run dev
```

You should see:
```
🚀 PDF to 3D Alignment API
Server running on http://localhost:3000
```

**Terminal 2 - Start Frontend (port 5173):**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v... ready in ... ms

➜  Local:   http://localhost:5173/
```

### 3. Open in Browser

Navigate to: **http://localhost:5173**

## Build for Production

```bash
# Build backend
cd backend
npm run build

# Build frontend
cd frontend
npm run build
```

## Project Structure

```
pdf-3d-alignment/
├── backend/                # Express API
│   ├── src/
│   │   ├── services/       # PDF extraction & processing logic
│   │   ├── routes/         # API endpoints
│   │   ├── models/         # Data models & database
│   │   └── middleware/     # Express middleware
│   ├── dist/               # Compiled JavaScript
│   └── package.json
│
├── frontend/               # React web app
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API client
│   │   └── styles/         # CSS files
│   ├── dist/               # Built app
│   └── package.json
│
└── uploads/                # Temporary PDF storage
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload PDF |
| GET | `/api/projects` | List projects |
| GET | `/api/projects/:id` | Get project |
| GET | `/api/alignments/:projectId` | Get alignment |
| GET | `/api/profiles/:alignmentId` | Get profiles |
| POST | `/api/export/:projectId` | Export data |

## Troubleshooting

### Port Already in Use

If port 3000 or 5173 is already in use:

```bash
# Backend: Change PORT in .env
# Frontend: Vite will auto-increment port
```

### CORS Issues

The frontend dev server proxies API requests. If you get CORS errors, check:
- Backend is running on port 3000
- Proxy configuration in `frontend/vite.config.ts`

### PDF Processing Errors

Ensure uploads directory has write permissions:
```bash
chmod -R 755 uploads/
```

### Node Modules Issues

Clear and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

1. Make changes to backend services → Backend restarts automatically
2. Make changes to React components → Frontend hot-reloads
3. Check console for errors
4. Test via browser at http://localhost:5173

## Next Steps

- Review [TECHNICAL_DESIGN.md](../TECHNICAL_DESIGN.md) for architecture details
- Check the API documentation in backend code
- Explore component structure in `frontend/src/components`
- Add your own PDF test files to `uploads/`

## Support

For issues or questions, refer to the code comments and technical documentation.

---

Happy coding! 🚀
