import mongoose from 'mongoose';
import dotenv from 'dotenv';
import LearningPath from './models/LearningPath.js';

dotenv.config();

const verifiedVideos = [
  { id: 'mJgZ0MOHL3o', title: 'HTML & CSS Full Course', duration: 120 },
  { id: 'W6NZfCO5SIk', title: 'JavaScript Full Course', duration: 180 },
  { id: 'bMknfKXIFA8', title: 'React JS Tutorial 2024', duration: 240 },
  { id: 'hQAHJsKyifw', title: 'React Hooks Deep Dive', duration: 60 },
  { id: '_uQrJ0TkZlc', title: 'Python for Beginners', duration: 120 },
  { id: 'vmEHCJofslg', title: 'Pandas & DataFrames', duration: 45 },
  { id: 'qw--VYLpxG4', title: 'PostgreSQL Full Course', duration: 120 },
  { id: 'OA6Y_eO_eCc', title: 'Redis Tutorial for Beginners', duration: 45 },
  { id: 'zjkBMFhNj_g', title: 'How Transformers Work', duration: 30 },
  { id: 'kCc8FmEb1nY', title: 'Let\'s build GPT', duration: 120 },
  { id: '46Xh7OFZ_No', title: 'Docker Crash Course', duration: 60 },
  { id: 'p8u_V2L6708', title: 'Kubernetes for Beginners', duration: 90 },
  { id: 'uD4azuP-Ym0', title: 'TypeScript Tutorial', duration: 60 },
  { id: '3JluqTojuME', title: 'Node JS Architecture', duration: 90 },
  { id: 'PkZNo7MFNFg', title: 'Web Development Roadmap', duration: 45 },
  { id: 'f7BAit-b80E', title: 'A Day in Local Development', duration: 15 }
];

const categories = [
  'Full Stack', 'Backend', 'Frontend', 'Data Science', 'AI/ML', 
  'DevOps', 'Cybersecurity', 'Cloud Computing', 'Mobile Dev', 'UI/UX'
];

const topicsPerCategory = {
  'Full Stack': ['MERN Architecture', 'Next.js 14 Complete', 'Web Scalability', 'Portfolio Engineering', 'E-Commerce Platform'],
  'Backend': ['Node.js Scaling', 'Advanced PostgreSQL', 'Distributed Redis', 'Go Services', 'Java Spring Microservices'],
  'Frontend': ['React Architecture', 'Tailwind & Flexbox', 'Animation Pro', 'Typed React with TS', 'Design Tokens'],
  'Data Science': ['Python for Analysts', 'Scientific Computing', 'Deep Learning Labs', 'NLP Practitioner', 'CV with Open CV'],
  'AI/ML': ['Llama Fine Tuning', 'RAG Implementations', 'PyTorch for Research', 'Stable Diffusion API', 'HuggingFace Ops'],
  'DevOps': ['Docker & Swarm', 'Helm & Kubernetes', 'CI/CD Pipelines', 'Terraform AWS Ops', 'Prometheus Monitoring'],
  'Cybersecurity': ['Network Defenses', 'Ethical Hacking Lab', 'OWASP Hardening', 'Crypto Protocols', 'IAM Best Practices'],
  'Cloud Computing': ['AWS Arch Expert', 'Azure Solutions', 'Cloud-Native Lambda', 'KNative Architect', 'GCP Engineering'],
  'Mobile Dev': ['React Native Expo', 'Flutter Fast', 'Kotlin Multiplatform', 'iOS Mobile UX', 'Advanced Swift UI'],
  'UI/UX': ['Figma Design Systems', 'Atomic Design Systems', 'Accessible UI Hooks', 'User Flow Labs', 'Hi-Fi Prototyping']
};

const images = [
  '1498050108023-c5249f4df085', '1633356122544-f9171a7401bb', '1551288049-bb14746f77d6', 
  '1558494949-ef010bfccdd1', '1677442136019-21780ecad995', '1451187580459-43490279c0fa',
  '1518770660439-4636190af475', '1461749280684-dccba630e2f6', '1432888498266-38ffec3eaf0a',
  '1526374965328-7f61d4dc18c5'
];

const generateProductionData = () => {
    const paths = [];
    let pathCounter = 1;
    let videoPtr = 0;
    
    categories.forEach(cat => {
        const catTopics = topicsPerCategory[cat];
        catTopics.forEach((topic, tIdx) => {
            const pathIdString = `6600${pathCounter.toString(16).padStart(20, '0')}`;
            
            const modules = [];
            for (let mIdx = 1; mIdx <= 4; mIdx++) {
                const lessons = [];
                for (let lIdx = 1; lIdx <= 3; lIdx++) {
                    const video = verifiedVideos[videoPtr % verifiedVideos.length];
                    videoPtr++;
                    
                    lessons.push({
                        title: `${topic} Session ${mIdx}.${lIdx}`,
                        videoId: video.id,
                        duration: Math.floor(video.duration / 3) || 30,
                        description: `Comprehensive industrial training on ${topic}. Session ${lIdx}.`,
                        order: lIdx
                    });
                }
                
                modules.push({
                    title: `Technical Pillar ${mIdx}: ${topic}`,
                    description: `Core structural components of ${topic} at enterprise scale.`,
                    order: mIdx,
                    lessons,
                    assignments: [
                        { title: `${topic} Project`, problemStatement: `Implement a production-ready solution for ${topic}.`, difficulty: 'Medium' }
                    ]
                });
            }
            
            paths.push({
                _id: new mongoose.Types.ObjectId(pathIdString),
                title: topic,
                targetRole: `${topic} Expert`,
                category: cat,
                difficulty: pathCounter % 3 === 0 ? 'Advanced' : (pathCounter % 2 === 0 ? 'Intermediate' : 'Beginner'),
                description: `Master ${topic} with this production-grade career track. Curated for senior engineering levels.`,
                image: images[pathCounter % images.length],
                modules
            });
            
            pathCounter++;
        });
    });
    
    return paths;
};

const runProductionSeeder = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skilltrack';
        await mongoose.connect(uri);
        console.log('--- PRODUCTION SEEDER STARTING ---');
        
        await LearningPath.deleteMany({});
        console.log('🗑️ Legacy records purged.');

        const prodData = generateProductionData();
        console.log(`Injecting ${prodData.length} track entities...`);

        for (const data of prodData) {
            try {
                const path = new LearningPath(data);
                await path.save();
            } catch (err) {
                console.error(`❌ FAILED TO SAVE: ${data.title}`);
                if (err.name === 'ValidationError') {
                    Object.keys(err.errors).forEach(key => {
                        console.error(`  - ${key}: ${err.errors[key].message}`);
                    });
                } else {
                    console.error(err);
                }
                process.exit(1);
            }
        }
        
        console.log(`✅ 50 Scaler-level Tracks Generated.`);
        console.log('--- PRODUCTION INFRASTRUCTURE READY ---');
        process.exit(0);
    } catch (err) {
        console.error('❌ SEEDER EXECUTION ERROR:', err);
        process.exit(1);
    }
};

runProductionSeeder();
