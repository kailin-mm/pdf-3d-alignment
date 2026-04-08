import { Coordinate, Alignment } from '../models/types';

/**
 * Geo-references alignment data
 * Converts local coordinates to lat/lng and maintains spatial relationships
 */
export class GeoReferencer {
  /**
   * Geo-reference alignment with optional UTM/lat-lng conversion
   */
  static geoReference(
    alignment: Coordinate[],
    options: {
      originLat?: number;
      originLng?: number;
      zone?: number;
      rotationDegrees?: number;
    } = {}
  ): Coordinate[] {
    const originLat = options.originLat || 51.5074; // London default
    const originLng = options.originLng || -0.1278;
    const rotation = ((options.rotationDegrees || 0) * Math.PI) / 180;

    return alignment.map((coord) => {
      // Apply rotation
      const rotX = coord.x * Math.cos(rotation) - coord.y * Math.sin(rotation);
      const rotY = coord.x * Math.sin(rotation) + coord.y * Math.cos(rotation);

      // Convert to lat/lng (simplified)
      // In production, use proper proj library for accurate projections
      const latOffset = (rotY / 110000) * 1; // Rough conversion
      const lngOffset = (rotX / (110000 * Math.cos((originLat * Math.PI) / 180))) * 1;

      return {
        x: originLng + lngOffset,
        y: originLat + latOffset,
        z: coord.z,
      };
    });
  }

  /**
   * Calculate bounding box for alignment
   */
  static calculateBounds(
    alignment: Coordinate[]
  ): {
    north: number;
    south: number;
    east: number;
    west: number;
  } {
    if (alignment.length === 0) {
      return { north: 0, south: 0, east: 0, west: 0 };
    }

    const lats = alignment.map((c) => c.y);
    const lngs = alignment.map((c) => c.x);

    return {
      north: Math.max(...lats),
      south: Math.min(...lats),
      east: Math.max(...lngs),
      west: Math.min(...lngs),
    };
  }

  /**
   * Create a simple geo-referenced grid for visualization
   */
  static createReferenceGrid(
    centerLat: number,
    centerLng: number,
    gridSpacing: number = 100
  ): Array<Array<{ lat: number; lng: number }>> {
    const grid: Array<Array<{ lat: number; lng: number }>> = [];

    for (let i = -5; i <= 5; i++) {
      const row: Array<{ lat: number; lng: number }> = [];
      for (let j = -5; j <= 5; j++) {
        const lat = centerLat + (i * gridSpacing) / 111000;
        const lng =
          centerLng +
          (j * gridSpacing) / (111000 * Math.cos((centerLat * Math.PI) / 180));
        row.push({ lat, lng });
      }
      grid.push(row);
    }

    return grid;
  }

  /**
   * Get bounds for Mapbox or similar mapping library
   */
  static getBoundsForMap(alignment: Coordinate[]) {
    const bounds = this.calculateBounds(alignment);
    return {
      sw: [bounds.west, bounds.south],
      ne: [bounds.east, bounds.north],
    };
  }
}
