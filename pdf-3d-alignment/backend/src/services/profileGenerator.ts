import { Alignment, Profile, ProfilePoint, Coordinate } from '../models/types';

/**
 * Generates horizontal and vertical profiles from alignment data
 */
export class ProfileGenerator {
  /**
   * Generate profile data from alignment coordinates
   */
  static generateProfiles(alignment: Alignment): Profile {
    const horizontal = this.generateHorizontalProfile(alignment.coordinates);
    const vertical = this.generateVerticalProfile(alignment.coordinates);

    return {
      id: `profile-${alignment.id}`,
      alignmentId: alignment.id,
      horizontal,
      vertical,
    };
  }

  /**
   * Generate horizontal profile (plan view)
   * Shows X, Y coordinates against chainage
   */
  private static generateHorizontalProfile(coordinates: Coordinate[]): ProfilePoint[] {
    const profile: ProfilePoint[] = [];
    let chainage = 0;

    for (let i = 0; i < coordinates.length; i++) {
      const current = coordinates[i];

      if (i > 0) {
        const prev = coordinates[i - 1];
        const dx = current.x - prev.x;
        const dy = current.y - prev.y;
        chainage += Math.sqrt(dx * dx + dy * dy);
      }

      profile.push({
        chainage: Math.round(chainage * 100) / 100,
        value: 0, // Placeholder for horizontal deviation
        x: current.x,
        y: current.y,
      });
    }

    return profile;
  }

  /**
   * Generate vertical profile (long section)
   * Shows elevation against chainage
   */
  private static generateVerticalProfile(coordinates: Coordinate[]): ProfilePoint[] {
    const profile: ProfilePoint[] = [];
    let chainage = 0;

    for (let i = 0; i < coordinates.length; i++) {
      const current = coordinates[i];

      if (i > 0) {
        const prev = coordinates[i - 1];
        const dx = current.x - prev.x;
        const dy = current.y - prev.y;
        const ds = Math.sqrt(dx * dx + dy * dy);
        chainage += ds;
      }

      // Calculate grade percentage if available
      let grade = 0;
      if (i > 0) {
        const prev = coordinates[i - 1];
        const dz = current.z - prev.z;
        const dx = current.x - prev.x;
        const dy = current.y - prev.y;
        const horizontalDistance = Math.sqrt(dx * dx + dy * dy);
        grade = horizontalDistance > 0 ? (dz / horizontalDistance) * 100 : 0;
      }

      profile.push({
        chainage: Math.round(chainage * 100) / 100,
        value: current.z, // Elevation in meters
      });
    }

    return profile;
  }

  /**
   * Calculate grades between consecutive points
   */
  static calculateGrades(
    profile: ProfilePoint[]
  ): Array<{ chainage: number; grade: number }> {
    const grades: Array<{ chainage: number; grade: number }> = [];

    for (let i = 1; i < profile.length; i++) {
      const current = profile[i];
      const prev = profile[i - 1];

      const chainageDiff = current.chainage - prev.chainage;
      const elevationDiff = current.value - prev.value;

      const grade = chainageDiff > 0 ? (elevationDiff / chainageDiff) * 100 : 0;

      grades.push({
        chainage: prev.chainage,
        grade: Math.round(grade * 1000) / 1000, // Round to 3 decimals
      });
    }

    return grades;
  }

  /**
   * Calculate curve radiuses (for horizontal alignment)
   */
  static calculateCurves(
    coordinates: Coordinate[]
  ): Array<{ start: number; radius: number }> {
    const curves: Array<{ start: number; radius: number }> = [];

    // Simplified placeholder - would calculate actual radius of curvature
    for (let i = 1; i < coordinates.length - 1; i++) {
      const p1 = coordinates[i - 1];
      const p2 = coordinates[i];
      const p3 = coordinates[i + 1];

      const radius = this.calculateRadiusOfCurvature(p1, p2, p3);

      if (radius > 100) {
        // Only record significant curves
        curves.push({
          start: i * 10, // Simplified chainage
          radius: Math.round(radius),
        });
      }
    }

    return curves;
  }

  /**
   * Calculate radius of curvature for three points
   */
  private static calculateRadiusOfCurvature(
    p1: Coordinate,
    p2: Coordinate,
    p3: Coordinate
  ): number {
    // Using the osculating circle method
    const ax = p1.x - p2.x;
    const ay = p1.y - p2.y;
    const bx = p3.x - p2.x;
    const by = p3.y - p2.y;

    const la = Math.sqrt(ax * ax + ay * ay);
    const lb = Math.sqrt(bx * bx + by * by);

    if (la === 0 || lb === 0) return Infinity;

    const cross = ax * by - ay * bx;
    const dot = ax * bx + ay * by;

    const sinTheta = cross / (la * lb);
    const cosTheta = dot / (la * lb);
    const angle = Math.atan2(sinTheta, cosTheta);

    const radius = la / (2 * Math.sin(angle / 2));

    return isFinite(radius) ? Math.abs(radius) : Infinity;
  }
}
