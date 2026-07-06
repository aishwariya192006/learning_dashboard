import mongoose from 'mongoose';
import dotenv from 'dotenv';
import LearningPath from './models/LearningPath.js';

dotenv.config();

const videoIdPool = [
  'mJgZ0MOHL3o', 'W6NZfCO5SIk', 'bMknfKXIFA8', 'hQAHJsKyifw', 
  '_uQrJ0TkZlc', 'vmEHCJofslg', 'qw--VYLpxG4', 'OA6Y_eO_eCc', 
  'zjkBMFhNj_g', 'kCc8FmEb1nY', '46Xh7OFZ_No', 'p8u_V2L6708', 
  'uD4azuP-Ym0', '3JluqTojuME', 'PkZNo7MFNFg'
];

const categories = [
  'Full Stack', 'Backend', 'Frontend', 'Data Science', 'AI/ML', 
  'DevOps', 'Cybersecurity', 'Cloud Computing', 'Mobile Dev', 'UI/UX'
];

const topics = {
  'Full Stack': ['MERN Stack', 'Next.js', 'Vue.js Mastery', 'Angular Pro', 'SvelteKit'],
  'Backend': ['Node.js Architecture', 'Django for Professionals', 'Go Microsystems', 'Java Spring Boot', 'FastAPI'],
  'Frontend': ['Advanced Tailwind', 'CSS Grid & Flexbox', 'Three.js 3D Web', 'Animation with Framer', 'Web Components'],
  'Data Science': ['Machine Learning 101', 'Data Visualization', 'Cleaning Data with SQL', 'Statistical Analysis', 'Big Data Engineering'],
  'AI/ML': ['Natural Language Processing', 'Computer Vision', 'Deep Learning with PyTorch', 'Reinforcement Learning', 'Stable Diffusion API'],
  'DevOps': ['Docker & Kubernetes', 'CI/CD Pipelines', 'Infrastructure as Code', 'Terraform on AWS', 'Linux System Admin'],
  'Cybersecurity': ['Ethical Hacking', 'Network Security', 'Pentesting Basics', 'OWASP Top 10', 'Encryption Standards'],
  'Cloud Computing': ['AWS Solutions Architect', 'Azure Fundamentals', 'Google Cloud Platform', 'Serverless Functions', 'Cloud Security'],
  'Mobile Dev': ['React Native Pro', 'Flutter for Cross-Platform', 'SwiftUI for iOS', 'Kotlin for Android', 'Mobile UX Design'],
  'UI/UX': ['Figma Design Systems', 'User Research Methods', 'Interactive Prototyping', 'Accessibility in Design', 'Typography for Web']
};

const images = [
  '1498050108023-c5249f4df085', '1633356122544-f9171a7401bb', '1551288049-bb14746f77d6', 
  '1558494949-ef010bfccdd1', '1677442136019-21780ecad995', '1451187580459-43490279c0fa',
  '1518770660439-4636190af475', '1461749280684-dccba630e2f6', '1432888498266-38ffec3eaf0a',
  '1526374965328-7f61d4dc18c5'
];

const generateLearningPaths = () => {
    const paths = [];
    let pathCounter = 1;
    
    // Generate 100 paths (10 categories x 10 topics per category) - well, 5 topics each x 2 rotations
    for (let rotation = 0; rotation < 2; rotation++) {
        categories.forEach(cat => {
            const catTopics = topics[cat];
            catTopics.forEach((topic, tIdx) => {
                const pathId = `6600000000000000000000${pathCounter.toString(16).padStart(2, '0')}`;
                
                const modules = [];
                for (let mIdx = 1; mIdx <= 4; mIdx++) {
                    const lessons = [];
                    for (let lIdx = 1; lIdx <= 3; lIdx++) {
                        const vidIdx = (pathCounter + mIdx + lIdx) % videoIdPool.length;
                        lessons.push({
                            _id: `66020000000000000000${pathCounter.toString(16).padStart(2, '0')}${mIdx}${lIdx}`,
                            title: `${topic} - Module ${mIdx} Lesson ${lIdx}`,
                            videoId: videoIdPool[vidIdx],
                            duration: 15 + (mIdx * 5),
                            description: `In-depth exploration of ${topic} concepts part ${lIdx}.`,
                            order: lIdx
                        });
                    }
                    
                    modules.push({
                        _id: `66010000000000000000${pathCounter.toString(16).padStart(2, '0')}${mIdx}0`,
                        title: `Module ${mIdx}: ${topic} Essentials`,
                        description: `Building the core foundation for ${topic} development.`,
                        order: mIdx,
                        lessons,
                        assignments: [
                            { 
                                title: `${topic} Project ${mIdx}`, 
                                problemStatement: `Implement a real-world solution using ${topic} techniques learned in module ${mIdx}.`, 
                                difficulty: mIdx > 2 ? 'Hard' : 'Medium' 
                            }
                        ]
                    });
                }
                
                paths.push({
                    _id: pathId,
                    title: rotation === 0 ? topic : `${topic} Mastery`,
                    targetRole: `${topic} Expert`,
                    category: cat,
                    difficulty: rotation === 0 ? 'Intermediate' : 'Advanced',
                    description: `Master ${topic} with this industry-aligned professional career track from SkillTrack Academy.`,
                    image: images[pathCounter % images.length],
                    modules
                });
                
                pathCounter++;
            });
        });
    }
    
    return paths;
};

const seedDatabase = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skilltrack';
    await mongoose.connect(uri);
    console.log('--- SYSTEM RECONSTRUCT INITIATED ---');
    
    await LearningPath.deleteMany({});
    console.log('🗑️ Legacy Paths Purged');

    const largeData = generateLearningPaths();
    await LearningPath.insertMany(largeData);
    
    console.log(`✅ ${largeData.length} Professional Tracks Initialized`);
    console.log('--- SYSTEM ARCHITECTURE COMPLETED ---');
    process.exit(0);
  } catch (err) {
    console.error('❌ SEED ERROR:', err);
    process.exit(1);
  }
};

seedDatabase();
