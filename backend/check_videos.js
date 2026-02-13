import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Video from './models/Video.js';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const checkVideos = async () => {
    await connectDB();
    const videos = await Video.find({});
    console.log('--- Video Records ---');
    console.log(JSON.stringify(videos, null, 2));
    process.exit();
};

checkVideos();
