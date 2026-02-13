import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  title: {
    type: String,
    required: [true, 'Please add a video title'],
    trim: true,
  },
  description: {
    type: String,
  },
  filePath: {
    type: String,
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'flagged'],
    default: 'pending',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Video', videoSchema);
