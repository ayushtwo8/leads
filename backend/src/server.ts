import express from 'express';
import type { Request, Response, NextFunction} from 'express';
import dotenv from 'dotenv'
import cors from 'cors'

import connectDB from './config/db.js';
import projectRoutes from './routes/projects.js';
import clientRoutes from './routes/clients.js';
import contactRoutes from './routes/contacts.js';
import subscriberRoutes from './routes/subscribers.js';

dotenv.config();
const app = express();

// connect to mongodb
connectDB();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/clients', clientRoutes);
app.use('/api/v1/contacts', contactRoutes);
app.use('/api/v1/subscribers', subscriberRoutes);

// health check
app.get('/api/health', (req, res) => {
    res.json({ message: 'backend is running'});
})

// error handling middleware
interface ErrorWithStatus extends Error {
    status? : number;
}

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.log("🔥 MULTER / CLOUDINARY ERROR:");
  console.log(err);

  console.log(process.env.CLOUDINARY_API_KEY)

  res.status(500).json({
    success: false,
    message: err.message || "Upload failed"
  });
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})

