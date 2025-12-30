import { describe, it, expect, vi } from 'vitest';
import { saveFileMetadata, getAllFiles, getFileById } from '../../src/services/fileService';

// Mock Prisma
const prismaMock = vi.hoisted(() => ({
  file: {
    create: vi.fn(),
    findMany: vi.fn(),
    findUnique: vi.fn(),
  },
}));

// Mock the default export of @prisma/client
vi.mock('@prisma/client', () => {
  return {
    PrismaClient: class {
      constructor() {
        return prismaMock;
      }
    },
  };
});

describe('FileService', () => {
  it('should save file metadata', async () => {
    const fileData = {
      originalName: 'test.csv',
      storagePath: '/uploads/test.csv',
      mimeType: 'text/csv',
      size: 1024,
    };

    const savedFile = {
      id: '123',
      ...fileData,
      createdAt: new Date(),
    };

    prismaMock.file.create.mockResolvedValue(savedFile as any);

    const result = await saveFileMetadata(fileData);

    expect(result).toEqual({
      id: '123',
      originalName: 'test.csv',
      mimeType: 'text/csv',
      size: 1024,
      createdAt: savedFile.createdAt.toISOString(),
    });
    expect(prismaMock.file.create).toHaveBeenCalledWith({
      data: fileData,
    });
  });

  it('should list all files', async () => {
    const files = [
      { id: '1', originalName: 'a.csv', mimeType: 'text/csv', size: 100, createdAt: new Date() },
      { id: '2', originalName: 'b.csv', mimeType: 'text/csv', size: 200, createdAt: new Date() },
    ];
    prismaMock.file.findMany.mockResolvedValue(files as any);

    const result = await getAllFiles();
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('1');
    expect(prismaMock.file.findMany).toHaveBeenCalledWith({
      orderBy: { createdAt: 'desc' }
    });
  });

  it('should get file by id', async () => {
    const file = { id: '1', originalName: 'a.csv', storagePath: '/path/to/a.csv', mimeType: 'text/csv', size: 100, createdAt: new Date() };
    prismaMock.file.findUnique.mockResolvedValue(file as any);

    const result = await getFileById('1');
    expect(result).toEqual({
      id: '1',
      originalName: 'a.csv',
      storagePath: '/path/to/a.csv',
      mimeType: 'text/csv',
      size: 100,
      createdAt: file.createdAt.toISOString()
    });
    expect(prismaMock.file.findUnique).toHaveBeenCalledWith({
      where: { id: '1' }
    });
  });
});
