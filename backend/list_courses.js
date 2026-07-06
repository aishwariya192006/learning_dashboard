import mongoose from 'mongoose';
import Course from './models/Course.js';
import dotenv from 'dotenv';
dotenv.config();

const list = async () => {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skilltrack');
    const courses = await Course.find({});
    console.log(JSON.stringify(courses, null, 2));
    process.exit(0);
};

list();
