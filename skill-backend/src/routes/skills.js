// src/routes/skills.js
const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');
const auth = require('../middleware/authMiddleware'); // or auth.js depending on your filename

// Create a skill (protected)
router.post('/', auth, skillController.createSkill);

// Get all skills (public)
router.get('/', skillController.getAllSkills);

// Get my skills (protected)
router.get('/mine', auth, skillController.getMySkills);

// Delete a skill (protected, owner only)
router.delete('/:id', auth, skillController.deleteSkill);

module.exports = router;
