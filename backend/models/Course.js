import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema({
  moduleTitle: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String, // URL to video
  },
  duration: {
    type: Number, // in minutes
  },
  videoId: {
    type: String, // YouTube Video ID
    required: false
  },
  order: {
    type: Number,
    required: true
  },
  videoPending: {
    type: Boolean,
    default: false
  },
  lessonContent: {
    type: String
  },
  lessonGeneratedAt: {
    type: Date
  }
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  instructor: {
    type: String,
    required: true,
    default: 'SkillTrack Academy'
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner',
  },
  skill: {
    type: String,
    required: true, // e.g. "React", "Python"
  },
  rating: {
    type: Number,
    default: 4.5
  },
  totalDuration: {
    type: Number, // total minutes
    default: 0,
  },
  modules: [moduleSchema],
}, {
  timestamps: true
});

// Auto-calculate totalDuration before saving
courseSchema.pre('save', function() {
  if (this.modules && this.modules.length > 0) {
    this.totalDuration = this.modules.reduce((acc, m) => acc + (m.duration || 0), 0);
  }
});

const Course = mongoose.model('Course', courseSchema);

export default Course;
