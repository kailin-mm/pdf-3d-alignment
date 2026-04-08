# Development Roadmap

## MVP Phase (Weeks 1-8)

### Week 1-2: Backend Infrastructure ✓
- [x] Express server setup
- [x] PDF upload endpoint
- [x] Database initialization (SQLite)
- [x] File routing structure

### Week 2-3: PDF Processing ✓
- [x] PDF to image extraction (pdf.js)
- [x] Image service integration
- [x] Alignment detection algorithm
- [x] Basic coordinate extraction

### Week 3-4: Profile Generation ✓
- [x] Horizontal profile calculation
- [x] Vertical profile calculation
- [x] Grade and curvature computation
- [x] Data persistence

### Week 4-5: Frontend & API Integration ✓
- [x] React project setup (Vite)
- [x] Component architecture
- [x] API client setup
- [x] Page routing

### Week 5-6: 3D Visualization ✓
- [x] Three.js integration
- [x] Alignment rendering
- [x] Camera controls
- [x] Profile display

### Week 6-7: Polish & Refinement
- [ ] Error handling improvements
- [ ] Performance optimization
- [ ] Responsive design fixes
- [ ] Data export formats (JSON, CSV, GeoJSON)

### Week 7-8: Testing & Pilot
- [ ] End-to-end testing
- [ ] Pilot user feedback
- [ ] Bug fixes
- [ ] Launch preparation

## Post-MVP Features (Future)

### Phase 2: Advanced Processing
- [ ] Multi-page PDF alignment support
- [ ] OCR for elevation markers
- [ ] Automatic scale detection
- [ ] CAD file import (.dwg, .dgn)

### Phase 3: Collaboration
- [ ] Project sharing
- [ ] Team workspace
- [ ] Version history
- [ ] Comments & annotations

### Phase 4: Integration
- [ ] GIS export (Shapefile, GeoJSON)
- [ ] IFC/BIM export
- [ ] Cloud storage
- [ ] API for third-party apps

### Phase 5: Advanced Visualization
- [ ] Virtual reality (VR) viewing
- [ ] Terrain mesh generation
- [ ] Real-time collaboration view
- [ ] Measurement tools

## Known Issues & TODOs

### Backend
- [ ] Implement actual OpenCV image processing for alignment detection
- [ ] Add OCR for elevation marker recognition
- [ ] Improve database transaction handling
- [ ] Add authentication & authorization
- [ ] Implement file cleanup for old uploads

### Frontend
- [ ] Add better loading states with progress
- [ ] Implement undo/redo for project edits
- [ ] Add keyboard shortcuts
- [ ] Optimize 3D rendering for large alignments
- [ ] Add mobile-friendly layout

### Tests
- [ ] Write unit tests for services
- [ ] Add integration tests
- [ ] E2E testing with Playwright/Cypress
- [ ] Performance benchmarks

### Documentation
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Component storybook
- [ ] User guide
- [ ] Video tutorials

---

Last Updated: April 7, 2026
