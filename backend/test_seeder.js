import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import LearningPath from './models/LearningPath.js';

dotenv.config();

const runTest = async () => {
    let logLines = [];
    const log = (msg) => {
        console.log(msg);
        logLines.push(msg);
    };

    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skilltrack';
        await mongoose.connect(uri);
        log('--- DIAGNOSTIC START ---');
        
        const testData = {
            title: 'Test Path',
            targetRole: 'Test Expert',
            category: 'Frontend',
            difficulty: 'Beginner',
            description: 'Test description',
            image: '1498050108023-c5249f4df085',
            modules: [
                {
                    title: 'Test Module',
                    description: 'Test module description',
                    order: 1,
                    lessons: [
                        {
                            title: 'Test Lesson',
                            videoId: 'mJgZ0MOHL3o',
                            duration: 30,
                            description: 'Test lesson description',
                            order: 1
                        }
                    ]
                }
            ]
        };

        const path = new LearningPath(testData);
        await path.save();
        log('✅ Success!');
    } catch (err) {
        log('❌ FAILED');
        if (err.errors) {
            Object.keys(err.errors).forEach(key => {
                log(`FIELD: ${key}`);
                log(`MESSAGE: ${err.errors[key].message}`);
                log(`VALUE: ${JSON.stringify(err.errors[key].value)}`);
            });
        } else {
            log(`ERROR: ${err.message}`);
        }
    } finally {
        fs.writeFileSync('diagnostic_output.txt', logLines.join('\n'));
        process.exit(0);
    }
};

runTest();
