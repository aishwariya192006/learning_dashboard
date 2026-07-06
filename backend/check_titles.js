import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const check = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const paths = await mongoose.connection.db.collection('learningpaths').find({}).toArray();
  const courses = await mongoose.connection.db.collection('courses').find({}).toArray();
  console.log('Total paths:', paths.length);
  paths.forEach(p => console.log(`- PATH: ${p.title}`));
  console.log('Total courses:', courses.length);
  courses.forEach(c => console.log(`- COURSE: ${c.title}`));
  process.exit(0);
};
check();
