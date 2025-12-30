import axios from 'axios';

export interface FileMetadata {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

const API_URL = 'http://localhost:3000';

export const uploadFile = async (file: File, onProgress?: (progress: number) => void): Promise<FileMetadata> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post(`${API_URL}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percentCompleted);
      }
    },
  });

  return response.data;
};

export const getFiles = async (): Promise<FileMetadata[]> => {
  const response = await axios.get(`${API_URL}/files`);
  return response.data;
};

export const getFileContent = async (id: string): Promise<string> => {
  const response = await axios.get(`${API_URL}/files/${id}/content`, {
    responseType: 'text',
  });
  return response.data;
};
