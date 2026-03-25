const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');

// GET all skills
router.get('/', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1 });
    res.json(skills);
  } catch (error) {
    console.error('Get skills error:', error);
    res.status(500).json({ message: error.message });
  }
});

// GET skills by category
router.get('/category/:category', async (req, res) => {
  try {
    const skills = await Skill.find({ category: req.params.category });
    if (!skills || skills.length === 0) {
      return res.status(404).json({ message: 'No skills found for this category' });
    }
    res.json(skills);
  } catch (error) {
    console.error('Get skills by category error:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST new skill
router.post('/', async (req, res) => {
  try {
    const skill = new Skill({
      category: req.body.category,
      skills: req.body.skills,
      proficiency: req.body.proficiency || 'Advanced',
    });

    const newSkill = await skill.save();
    res.status(201).json(newSkill);
  } catch (error) {
    console.error('Create skill error:', error);
    res.status(400).json({ message: error.message });
  }
});

// UPDATE skill
router.patch('/:id', async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    if (req.body.category) skill.category = req.body.category;
    if (req.body.skills) skill.skills = req.body.skills;
    if (req.body.proficiency) skill.proficiency = req.body.proficiency;

    const updatedSkill = await skill.save();
    res.json(updatedSkill);
  } catch (error) {
    console.error('Update skill error:', error);
    res.status(400).json({ message: error.message });
  }
});

// DELETE skill
router.delete('/:id', async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Delete skill error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
