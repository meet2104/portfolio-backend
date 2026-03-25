const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Input validation helper
const validateContact = (data) => {
  const errors = [];
  
  // Name validation
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }
  if (data.name && data.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.push('Invalid email address');
  }
  
  // Message validation
  if (!data.message || data.message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long');
  }
  if (data.message && data.message.length > 1000) {
    errors.push('Message must be less than 1000 characters');
  }
  
  // Check for XSS patterns
  const xssPattern = /<script|javascript:|on\w+=/i;
  if (xssPattern.test(data.name) || xssPattern.test(data.email) || xssPattern.test(data.message)) {
    errors.push('Invalid content detected');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// GET all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new contact message
router.post('/', async (req, res) => {
  try {
    // Validate input
    const validation = validateContact(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: validation.errors 
      });
    }

    const contact = new Contact({
      name: req.body.name.trim(),
      email: req.body.email.toLowerCase().trim(),
      message: req.body.message.trim(),
    });

    const newContact = await contact.save();
    
    // In production, you could send email notification here
    // await sendEmailNotification(newContact);
    
    res.status(201).json({ 
      message: 'Message sent successfully! I will get back to you soon.', 
      data: { 
        id: newContact._id,
        createdAt: newContact.createdAt 
      }
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      message: 'Failed to send message. Please try again later.' 
    });
  }
});

module.exports = router;