// backend/src/middleware/upload.ts
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import type { Request } from 'express';
import cloudinary from '../config/cloudinary.js';

console.log("upload ts")

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'portfolio', // Folder name in Cloudinary
    allowed_formats: ['jpg', 'png', 'jpeg', 'gif', 'webp'],
    transformation: [{ 
      width: 450, 
      height: 350, 
      crop: 'fill', // Auto crop to 450x350 (BONUS FEATURE!)
      quality: 'auto',
      fetch_format: 'auto' // Auto WebP
    }]
  } as any
});

// Multer upload configuration
export const upload = multer({
  
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }

  
});
