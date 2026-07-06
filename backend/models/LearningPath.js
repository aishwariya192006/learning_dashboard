import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  problemStatement: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
});

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Lesson title is required'] },
  videoId: { 
    type: String, 
    validate: {
      validator: function(v) {
        if (!v) return true;
        return v.length === 11;
      },
      message: props => `${props.value} is not a valid 11-character YouTube ID!`
    }
  },
  videoPending: { type: Boolean, default: false },
  videoUrl: { type: String },
  duration: { type: Number, required: [true, 'Lesson duration is required'] }, // in minutes
  description: { type: String },
  order: { type: Number, required: true }
});

const moduleSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Module title is required'] },
  description: { type: String, required: [true, 'Module description is required'] },
  order: { type: Number, required: true },
  lessons: [lessonSchema],
  assignments: [assignmentSchema],
  lessonContent: {
    type: String
  },
  lessonGeneratedAt: {
    type: Date
  }
});

const learningPathSchema = new mongoose.Schema({
  title: {
    type: String, // e.g., "Full Stack Developer"
    required: true,
  },
  targetRole: {
    type: String,
    required: true, // e.g., "Full Stack Developer", "Data Scientist"
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    enum: [
      'Web Development', 'Frontend Development', 'Backend Development', 
      'Data Science & AI', 'Programming & DSA'
    ],
    required: true
  },
  image: {
    type: String, // ID or URL
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner',
    required: true
  },
  totalDuration: {
    type: Number,
    default: 0
  },
  modules: [moduleSchema],
}, {
  timestamps: true
});

learningPathSchema.pre('save', async function() {
  if (this.modules) {
    this.totalDuration = this.modules.reduce((pathAcc, m) => {
      const moduleDuration = m.lessons ? m.lessons.reduce((modAcc, l) => modAcc + (l.duration || 0), 0) : 0;
      return pathAcc + moduleDuration;
    }, 0);
  }
});


const LearningPath = mongoose.model('LearningPath', learningPathSchema);

export default LearningPath;
