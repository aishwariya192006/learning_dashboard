import LearningPath from '../models/LearningPath.js';

// @desc    Get all learning paths
// @route   GET /api/paths
const getLearningPaths = async (req, res) => {
  const paths = await LearningPath.find({});
  res.json(paths);
};

// @desc    Get single learning path
// @route   GET /api/paths/:id
const getLearningPathById = async (req, res) => {
  const path = await LearningPath.findById(req.params.id);
  if (path) {
    res.json(path);
  } else {
    res.status(404).json({ message: 'Learning path not found' });
  }
};

// @desc    Create learning path
const createLearningPath = async (req, res) => {
  const { title, targetRole, description, category, modules } = req.body;
  const path = new LearningPath({ title, targetRole, description, category, modules });
  const created = await path.save();
  res.status(201).json(created);
};

// @desc    Update learning path
const updateLearningPath = async (req, res) => {
  const path = await LearningPath.findById(req.params.id);
  if (path) {
    path.title = req.body.title || path.title;
    path.targetRole = req.body.targetRole || path.targetRole;
    path.description = req.body.description || path.description;
    path.modules = req.body.modules || path.modules;
    const updated = await path.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: 'Learning path not found' });
  }
};

const deleteLearningPath = async (req, res) => {
  const path = await LearningPath.findById(req.params.id);
  if (path) {
    await LearningPath.deleteOne({ _id: path._id });
    res.json({ message: 'Path removed' });
  } else {
    res.status(404).json({ message: 'Path not found' });
  }
};

export { getLearningPaths, getLearningPathById, createLearningPath, updateLearningPath, deleteLearningPath };
