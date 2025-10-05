// src/controllers/requestController.js
const SwapRequest = require('../models/SwapRequest');
const Skill = require('../models/Skill');

exports.createRequest = async (req, res) => {
  try {
    const { skillId, message } = req.body;
    const skill = await Skill.findById(skillId);
    if (!skill) return res.status(404).json({ msg: 'Skill not found' });
    if (skill.owner.toString() === req.user.id) return res.status(400).json({ msg: 'Cannot request your own skill' });

    const existing = await SwapRequest.findOne({ skill: skillId, from: req.user.id, status: 'pending' });
    if (existing) return res.status(400).json({ msg: 'You already have a pending request for this skill' });

    const reqDoc = new SwapRequest({
      skill: skillId,
      from: req.user.id,
      to: skill.owner,
      message: message || ''
    });

    await reqDoc.save();
    const populated = await reqDoc.populate('skill from to', 'title name email');
    res.status(201).json(populated);
  } catch (err) {
    console.error('createRequest error', err);
    res.status(500).send('Server error');
  }
};

exports.getSentRequests = async (req, res) => {
  try {
    const docs = await SwapRequest.find({ from: req.user.id }).populate('skill to', 'title name email').sort('-createdAt');
    res.json(docs);
  } catch (err) {
    console.error('getSentRequests', err);
    res.status(500).send('Server error');
  }
};

exports.getReceivedRequests = async (req, res) => {
  try {
    const docs = await SwapRequest.find({ to: req.user.id }).populate('skill from', 'title name email').sort('-createdAt');
    res.json(docs);
  } catch (err) {
    console.error('getReceivedRequests', err);
    res.status(500).send('Server error');
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // expected 'accept' or 'reject' or 'cancel'
    const doc = await SwapRequest.findById(id);
    if (!doc) return res.status(404).json({ msg: 'Request not found' });

    // only recipient (to) can accept/reject, only requester (from) can cancel
    if (action === 'cancel') {
      if (doc.from.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
      doc.status = 'cancelled';
    } else if (action === 'accept') {
      if (doc.to.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
      doc.status = 'accepted';
    } else if (action === 'reject') {
      if (doc.to.toString() !== req.user.id) return res.status(403).json({ msg: 'Not authorized' });
      doc.status = 'rejected';
    } else {
      return res.status(400).json({ msg: 'Invalid action' });
    }

    await doc.save();
    const populated = await doc.populate('skill from to', 'title name email');
    res.json(populated);
  } catch (err) {
    console.error('updateRequestStatus', err);
    res.status(500).send('Server error');
  }
};
