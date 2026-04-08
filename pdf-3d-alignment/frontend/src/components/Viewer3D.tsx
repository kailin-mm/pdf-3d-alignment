import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Alignment, Profile } from '../types';
import './Viewer3D.css';

interface Viewer3DProps {
  alignment: Alignment;
  profile?: Profile;
}

export const Viewer3D: React.FC<Viewer3DProps> = ({ alignment, profile }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Three.js scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      10000
    );
    camera.position.set(500, 300, 500);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(500, 500, 500);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Draw alignment as a polyline
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];

    alignment.coordinates.forEach((coord) => {
      positions.push(coord.x, coord.z, coord.y); // Swap for better visualization
    });

    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

    const material = new THREE.LineBasicMaterial({ color: 0x0066cc, linewidth: 3 });
    const line = new THREE.Line(geometry, material);
    scene.add(line);

    // Draw points along alignment
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));

    const pointMaterial = new THREE.PointsMaterial({
      color: 0xff0000,
      size: 5,
    });
    const points = new THREE.Points(pointGeometry, pointMaterial);
    scene.add(points);

    // Draw ground plane
    const planeGeometry = new THREE.PlaneGeometry(1000, 1000);
    const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = Math.min(...alignment.coordinates.map((c) => c.z)) - 10;
    scene.add(plane);

    // Draw grid
    const gridHelper = new THREE.GridHelper(1000, 20, 0x888888, 0xcccccc);
    gridHelper.position.y = Math.min(...alignment.coordinates.map((c) => c.z)) - 10;
    scene.add(gridHelper);

    // Mouse controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    renderer.domElement.addEventListener('mousedown', (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    renderer.domElement.addEventListener('mousemove', (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaX * 0.005);
        camera.position.applyAxisAngle(
          new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), -deltaX * 0.005),
          deltaY * 0.005
        );
        camera.lookAt(0, 0, 0);

        previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    });

    renderer.domElement.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Zoom with mouse wheel
    renderer.domElement.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomSpeed = 0.1;
      const direction = camera.position.clone().normalize();
      const distance = camera.position.length();
      const newDistance = e.deltaY > 0 ? distance * (1 + zoomSpeed) : distance * (1 - zoomSpeed);
      camera.position.copy(direction.multiplyScalar(newDistance));
      camera.lookAt(0, 0, 0);
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [alignment, profile]);

  return (
    <div className="viewer-3d">
      <div className="viewer-header">
        <h2>🎯 3D Alignment Visualization</h2>
        <p className="viewer-hint">Drag to rotate • Scroll to zoom</p>
      </div>
      <div className="viewer-container" ref={containerRef}></div>
    </div>
  );
};
