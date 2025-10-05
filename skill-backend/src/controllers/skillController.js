// src/controllers/skillController.js
const Skill = require('../models/Skill');

exports.createSkill = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    if (!title) return res.status(400).json({ msg: 'Title is required' });

    const skill = new Skill({
      title,
      description: description || '',
      category: category || '',
      owner: req.user.id,
    });

    await skill.save();
    res.status(201).json(skill);
  } catch (err) {
    console.error('createSkill error:', err);
    res.status(500).send('Server error');
  }
};

exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find().populate('owner', 'name email');
    res.json(skills);
  } catch (err) {
    console.error('getAllSkills error:', err);
    res.status(500).send('Server error');
  }
};

exports.getMySkills = async (req, res) => {
  try {
    const skills = await Skill.find({ owner: req.user.id }).populate('owner', 'name email');
    res.json(skills);
  } catch (err) {
    console.error('getMySkills error:', err);
    res.status(500).send('Server error');
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ msg: 'Skill not found' });
    if (skill.owner.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });

    await skill.remove();
    res.json({ msg: 'Skill removed' });
  } catch (err) {
    console.error('deleteSkill error:', err);
    res.status(500).send('Server error');
  }
};
