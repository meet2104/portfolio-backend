const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  techStack: {
    type: [String],
    required: true,
  },
  image: String,
  repoUrl: String,
  liveUrl: String,
  featured: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    enum: ['MERN', 'AI/Automation', 'Full-Stack'],
    default: 'MERN',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Project', ProjectSchema);