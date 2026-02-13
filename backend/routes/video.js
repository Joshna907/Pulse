import express from 'express';
import { uploadVideo, getVideos, streamVideo, getAdminVideos } from '../controllers/videoController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.route('/')
  .post(protect, upload.single('video'), uploadVideo)
  .get(protect, getVideos);

router.get('/admin', protect, admin, getAdminVideos);

router.get('/stream/:id', protect, streamVideo);

export default router;
