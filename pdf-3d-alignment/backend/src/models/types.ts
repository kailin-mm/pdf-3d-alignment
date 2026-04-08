// Data models for the application

export interface Project {
  id: string;
  name: string;
  uploadedAt: Date;
  filePath: string;
  pdfFileName: string;
  status: 'processing' | 'completed' | 'error';
  errorMessage?: string;
}

export interface Coordinate {
  x: number;
  y: number;
  z: number;
}

export interface Alignment {
  id: string;
  projectId: string;
  coordinates: Coordinate[];
  startPoint: {
    lat: number;
    lng: number;
  };
  endPoint: {
    lat: number;
    lng: number;
  };
  length: number;
}

export interface ProfilePoint {
  chainage: number;
  value: number;
  x?: number;
  y?: number;
}

export interface Profile {
  id: string;
  alignmentId: string;
  horizontal: ProfilePoint[];
  vertical: ProfilePoint[];
}

export interface ProcessingResult {
  success: boolean;
  message: string;
  projectId?: string;
  alignmentId?: string;
  profileId?: string;
}
