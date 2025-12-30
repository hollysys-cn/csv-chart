import { PrismaClient } from '@prisma/client';
import { FileMetadata } from '../types/shared';

const prisma = new PrismaClient();

export const saveFileMetadata = async (data: {
  originalName: string;
  storagePath: string;
  mimeType: string;
  size: number;
}): Promise<FileMetadata> => {
  const file = await prisma.file.create({
    data: {
      originalName: data.originalName,
      storagePath: data.storagePath,
      mimeType: data.mimeType,
      size: data.size,
    },
  });

  return {
    id: file.id,
    originalName: file.originalName,
    mimeType: file.mimeType,
    size: file.size,
    createdAt: file.createdAt.toISOString(),
  };
};

export const getAllFiles = async (): Promise<FileMetadata[]> => {
  const files = await prisma.file.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return files.map((file) => ({
    id: file.id,
    originalName: file.originalName,
    mimeType: file.mimeType,
    size: file.size,
    createdAt: file.createdAt.toISOString(),
  }));
};

export const getFileById = async (id: string): Promise<(FileMetadata & { storagePath: string }) | null> => {
  const file = await prisma.file.findUnique({
    where: { id },
  });

  if (!file) {
    return null;
  }

  return {
    id: file.id,
    originalName: file.originalName,
    mimeType: file.mimeType,
    size: file.size,
    createdAt: file.createdAt.toISOString(),
    storagePath: file.storagePath,
  };
};
