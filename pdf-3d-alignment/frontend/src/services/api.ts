import axios, { AxiosInstance } from 'axios';
import { Project, Alignment, Profile } from '../types';

class APIClient {
  private client: AxiosInstance;

  constructor(baseURL = '/api') {
    this.client = axios.create({
      baseURL,
      timeout: 30000,
    });
  }

  // Projects
  async uploadPDF(file: File, name?: string): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);
    if (name) formData.append('name', name);

    return this.client.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async getProjects(): Promise<Project[]> {
    const response = await this.client.get('/projects');
    return response.data;
  }

  async getProject(id: string): Promise<Project> {
    const response = await this.client.get(`/projects/${id}`);
    return response.data;
  }

  async deleteProject(id: string): Promise<any> {
    return this.client.delete(`/projects/${id}`);
  }

  // Alignments
  async getAlignmentByProject(projectId: string): Promise<Alignment> {
    const response = await this.client.get(`/alignments/${projectId}`);
    return response.data;
  }

  async getAlignment(alignmentId: string): Promise<Alignment> {
    const response = await this.client.get(`/alignments/id/${alignmentId}`);
    return response.data;
  }

  // Profiles
  async getProfile(alignmentId: string): Promise<Profile> {
    const response = await this.client.get(`/profiles/${alignmentId}`);
    return response.data;
  }

  // Export
  async exportData(projectId: string, format: 'json' | 'csv' | 'geojson' = 'json'): Promise<any> {
    return this.client.post(
      `/export/${projectId}`,
      { format },
      { responseType: 'blob' }
    );
  }
}

export const apiClient = new APIClient();
export default apiClient;
