import Video from '../models/Video.js';
import fs from 'fs';
import path from 'path';
import { startProcessing } from '../services/processingService.js';
import asyncHandler from 'express-async-handler';

// @desc    Upload a video
// @route   POST /api/videos
// @access  Private
export const uploadVideo = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded');
  }

  const { title, description } = req.body;

  const video = await Video.create({
    user: req.user._id, // From auth middleware
    title,
    description,
    filePath: req.file.path,
    fileName: req.file.filename,
    fileSize: req.file.size,
    status: 'pending', // Initial status
  });

  res.status(201).json(video);

  // Trigger sensitivity analysis
  startProcessing(video._id, req.io);
});

// @desc    Get all videos
// @route   GET /api/videos
// @access  Private (or Public)
export const getVideos = asyncHandler(async (req, res) => {
  // Return videos for the current user only (User Isolation)
  const videos = await Video.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(videos);
});

// @desc    Get all videos (Admin)
// @route   GET /api/videos/admin
// @access  Private/Admin
export const getAdminVideos = asyncHandler(async (req, res) => {
  const videos = await Video.find({}).populate('user', 'username email').sort({ createdAt: -1 });
  res.json(videos);
});

// @desc    Stream a video
// @route   GET /api/videos/stream/:id
// @access  Private
export const streamVideo = asyncHandler(async (req, res) => {
  console.log('Stream Video Request:', req.params.id);
  const video = await Video.findById(req.params.id);
  if (!video) {
    console.log('Video document not found in DB');
    res.status(404);
    throw new Error('Video not found');
  }

  console.log('Video Found:', video.title);
  console.log('File Path from DB:', video.filePath);
  
  const videoPath = video.filePath;
  console.log('Absolute Path attempt:', path.resolve(videoPath));
  console.log('Does file exist?', fs.existsSync(videoPath));

  // CRITICAL: Check if file exists before streaming
  if (!fs.existsSync(videoPath)) {
    console.log('File missing on disk');
    res.status(404);
    throw new Error('Video file not found on server');
  }

  const videoSize = fs.statSync(videoPath).size;
  const range = req.headers.range;

  const ext = path.extname(videoPath).toLowerCase();
  let contentType = 'video/mp4';
  if (ext === '.mkv') contentType = 'video/x-matroska';
  if (ext === '.avi') contentType = 'video/x-msvideo';
  if (ext === '.mov') contentType = 'video/quicktime';
  
  console.log('Serving Content-Type:', contentType);

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : videoSize - 1;
    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      'Content-Range': `bytes ${start}-${end}/${videoSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': contentType,
    };
    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      'Content-Length': videoSize,
      'Content-Type': contentType,
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
});
