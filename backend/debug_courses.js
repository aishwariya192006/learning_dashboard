import mongoose from 'mongoose';
import Course from './models/Course.js';
import dotenv from 'dotenv';
dotenv.config();

const dump = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skilltrack');
        const courses = await Course.find({}).limit(3);
        console.log('--- CURRICULUM SNAPSHOT ---');
        courses.forEach(c => {
            console.log(`Course: ${c.title} (Skill: ${c.skill})`);
            c.modules.forEach(m => {
                console.log(`  - Module: ${m.title} (${m.duration} mins) -> ${m.contentUrl}`);
            });
        });
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

dump();
