import { Request, Response } from 'express';
import { saveFileMetadata, getAllFiles, getFileById } from '../services/fileService';
import path from 'path';
import fs from 'fs';

export const uploadFile = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const fileMetadata = await saveFileMetadata({
      originalName: req.file.originalname,
      storagePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size,
    });

    res.status(201).json(fileMetadata);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const listFiles = async (req: Request, res: Response) => {
  try {
    const files = await getAllFiles();
    res.json(files);
  } catch (error) {
    console.error('List files error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getFileContent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const file = await getFileById(id);

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    const absolutePath = path.resolve(file.storagePath);

    if (!fs.existsSync(absolutePath)) {
      return res.status(404).json({ message: 'File not found on disk' });
    }

    res.sendFile(absolutePath);
  } catch (error) {
    console.error('Get file content error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
