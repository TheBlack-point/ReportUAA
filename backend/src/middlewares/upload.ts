import type { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';

export const UPLOADS_DIR = 'uploads';

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: UPLOADS_DIR,
    filename: (_req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}${extension}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024, files: 3 },
    fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Solo se permiten imágenes'));
        }
        cb(null, true);
    },
});

// Up to 3 photos in the "photos" field; multer errors become a 400
export const uploadPhotos = (req: Request, res: Response, next: NextFunction) => {
    upload.array('photos', 3)(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
            const message = err.code === 'LIMIT_FILE_SIZE'
                ? 'Cada imagen debe pesar máximo 5 MB'
                : 'Máximo 3 imágenes por reporte';
            return res.status(400).json({ message });
        }

        if (err instanceof Error) {
            return res.status(400).json({ message: err.message });
        }

        next();
    });
};
