const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Input validation helper
const validateProject = (data) => {
  const errors = [];
  
  if (!data.title || data.title.trim().length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  if (!data.description || data.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  if (!Array.isArray(data.techStack) || data.techStack.length === 0) {
    errors.push('At least one technology is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// GET all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET featured projects
router.get('/featured', async (req, res) => {
  try {
    const projects = await Project.find({ featured: true }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new project
router.post('/', async (req, res) => {
  try {
    // Validate input
    const validation = validateProject(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: validation.errors 
      });
    }

    const project = new Project({
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      techStack: req.body.techStack,
      image: req.body.image?.trim(),
      repoUrl: req.body.repoUrl?.trim(),
      liveUrl: req.body.liveUrl?.trim(),
      featured: req.body.featured || false,
      category: req.body.category || 'MERN',
    });

    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(400).json({ message: error.message });
  }
});

// UPDATE project
router.patch('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (req.body.title) project.title = req.body.title;
    if (req.body.description) project.description = req.body.description;
    if (req.body.techStack) project.techStack = req.body.techStack;
    if (req.body.image) project.image = req.body.image;
    if (req.body.repoUrl) project.repoUrl = req.body.repoUrl;
    if (req.body.liveUrl) project.liveUrl = req.body.liveUrl;
    if (req.body.featured !== undefined) project.featured = req.body.featured;
    if (req.body.category) project.category = req.body.category;

    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;