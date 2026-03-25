const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['Frontend', 'Backend', 'Database', 'AI/Automation', 'DevOps'],
  },
  skills: {
    type: [String],
    required: true,
  },
  proficiency: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Advanced',
  },
});

module.exports = mongoose.model('Skill', SkillSchema);