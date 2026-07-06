import User from '../models/User.js';
import LearningPath from '../models/LearningPath.js';
import generateToken from '../utils/generateToken.js';

// @desc    Auth user & get token
// @route   POST /api/users/login
const authUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

const registerUser = async (req, res) => {
  const { name, email, password, role, skills } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400).json({ message: 'User already exists' });
    return;
  }

  const user = await User.create({ name, email, password, role: role || 'user', skills: skills || [] });
  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).populate('enrolledPaths.pathId');
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

const enrollPath = async (req, res) => {
  const { pathId } = req.body;
  const user = await User.findById(req.user._id);
  const path = await LearningPath.findById(pathId);

  if (!path) return res.status(404).json({ message: 'Learning path not found' });

  const alreadyEnrolled = user.enrolledPaths.find(p => String(p.pathId) === String(pathId));
  if (alreadyEnrolled) return res.status(400).json({ message: 'Already enrolled' });

  user.enrolledPaths.push({ pathId, progress: 0, completedModules: [] });
  await user.save();
  res.status(201).json({ message: 'Enrolled successfully' });
};

const updateProgress = async (req, res) => {
  const { pathId, lessonId } = req.body;
  const user = await User.findById(req.user._id);
  const pathIndex = user.enrolledPaths.findIndex(p => String(p.pathId) === String(pathId));

  if (pathIndex === -1) return res.status(404).json({ message: 'Not enrolled' });

  const enrolled = user.enrolledPaths[pathIndex];
  if (!enrolled.completedModules.includes(lessonId)) {
    enrolled.completedModules.push(lessonId);
    
    // Calculate progress
    const path = await LearningPath.findById(pathId);
    const totalLessons = path.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
    enrolled.progress = Math.round((enrolled.completedModules.length / totalLessons) * 100);

    // Award XP for completing a lesson
    user.xp = (user.xp || 0) + 100;
    
    await user.save();
    res.json({ message: 'Progress updated', progress: enrolled.progress, xp: user.xp });
  } else {
    res.status(400).json({ message: 'Already completed' });
  }
};

const analyzeSkillGap = async (req, res) => {
  const { targetRole } = req.body;
  
  // Real world logic would be more complex, using path data to find skills
  const requiredSkills = ['React', 'Node.js', 'System Design', 'MongoDB', 'AWS'];
  const userSkills = req.user.skills || [];
  const missingSkills = requiredSkills.filter(s => !userSkills.includes(s));

  // Find paths that match the target role
  const recommendedPaths = await LearningPath.find({ 
    $or: [
      { targetRole: new RegExp(targetRole, 'i') },
      { title: new RegExp(targetRole, 'i') }
    ]
  }).limit(3);

  res.json({ 
    targetRole, 
    requiredSkills,
    missingSkills, 
    recommendedPaths 
  });
};

const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) user.password = req.body.password;
    const updated = await user.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

export { 
  authUser, registerUser, getUserProfile, enrollPath, updateProgress, analyzeSkillGap, updateUserProfile 
};
