# PDF to 3D Alignment MVP

A web application that converts engineering PDF drawings into 3D alignment data and visualizations.

## Features

- 📄 PDF upload and processing
- 📊 Automatic alignment extraction from drawings
- 📈 Horizontal and vertical profile generation
- 🎯 3D alignment visualization
- 📍 Geo-reference positioning

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Development

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Access the app at `http://localhost:5173`

## Project Structure

```
pdf-3d-alignment/
├── backend/          # Express API server (port 3000)
│   ├── src/
│   │   ├── services/     # PDF extraction & processing
│   │   ├── routes/       # API endpoints
│   │   ├── models/       # Data models
│   │   └── middleware/   # Upload handling
│   └── package.json
│
├── frontend/         # React app (port 5173)
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API client
│   │   └── styles/       # CSS
│   └── package.json
│
└── uploads/         # Temporary file storage
```

## Technology Stack

**Backend:**
- Node.js + Express
- TypeScript
- pdf.js (PDF processing)
- Sharp (image processing)
- SQLite (data storage)

**Frontend:**
- React 18
- TypeScript
- Three.js (3D visualization)
- Vite (build tool)
- Axios (HTTP client)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload PDF file |
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get project details |
| GET | `/api/alignments/:id` | Get alignment data |
| GET | `/api/profiles/:id` | Get profile data |
| POST | `/api/export/:id` | Export data |

## Workflow

1. **Upload**: User uploads a PDF drawing
2. **Extract**: App extracts alignment data from the PDF
3. **Process**: Generate horizontal and vertical profiles
4. **Visualize**: View the 3D alignment and profiles
5. **Export**: Download processed data

## Development Status

**MVP Phase** (Target: 6-8 weeks)

See [TECHNICAL_DESIGN.md](../TECHNICAL_DESIGN.md) for detailed technical architecture.

## Contributing

This is an MVP project. Please follow the project structure and coding standards established in the technical design.

## License

Internal use only.
