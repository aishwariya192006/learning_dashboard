import mongoose from 'mongoose';
import LearningPath from './models/LearningPath.js';
import dotenv from 'dotenv';
dotenv.config();

const checkPaths = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skilltrack');
        const paths = await LearningPath.find({});
        
        console.log(`Found ${paths.length} learning paths.\n`);
        
        paths.forEach(p => {
            console.log(`-----------------------------------`);
            console.log(`Path: ${p.title}`);
            console.log(`ID: ${p._id}`);
            p.modules.forEach(m => {
                console.log(`  Module: ${m.title}`);
                m.lessons.forEach(l => {
                    console.log(`    Lesson: ${l.title} | VideoID: ${l.videoId}`);
                });
            });
        });
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkPaths();
