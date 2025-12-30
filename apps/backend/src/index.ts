import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import fileRoutes from './routes/fileRoutes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', fileRoutes);

app.get('/', (_req, res) => {
  res.json({ message: 'Hello from Backend!', status: 'ok' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
