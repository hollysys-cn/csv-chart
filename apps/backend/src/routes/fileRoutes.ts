import { Router } from 'express';
import { upload } from '../middlewares/upload';
import { uploadFile, listFiles, getFileContent } from '../controllers/fileController';

const router = Router();

router.post('/upload', upload.single('file'), uploadFile);
router.get('/files', listFiles);
router.get('/files/:id/content', getFileContent);

export default router;
