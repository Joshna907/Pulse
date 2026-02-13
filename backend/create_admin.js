import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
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

const makeAdmin = async () => {
    await connectDB();
    
    // Get email from command line arg
    const email = process.argv[2];
    
    if (!email) {
        console.log('Please provide an email address. Usage: node create_admin.js <email>');
        process.exit(1);
    }

    const user = await User.findOne({ email });

    if (user) {
        user.role = 'admin';
        await user.save();
        console.log(`SUCCESS: User ${user.email} is now an ADMIN.`);
    } else {
        console.log(`User with email ${email} not found.`);
    }

    process.exit();
};

makeAdmin();
