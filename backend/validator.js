import mongoose from 'mongoose';
import LearningPath from './models/LearningPath.js';
import dotenv from 'dotenv';
dotenv.config();

async function validate() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const count = await LearningPath.countDocuments({});
        console.log(`POLL_RESULT: ${count} documents found.`);
        if (count >= 50) {
            console.log("SUCCESS: Curriculum seeded successfully.");
        } else {
            console.log("FAILURE: Insufficient documents found.");
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

validate();
