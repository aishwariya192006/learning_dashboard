import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import learningPathRoutes from './routes/learningPathRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';

dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/paths', learningPathRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/lessons', lessonRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('SkillTrack API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
