// src/models/SwapRequest.js
const mongoose = require('mongoose');

const SwapRequestSchema = new mongoose.Schema({
  skill: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
  from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // requester
  to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },   // owner of skill
  message: { type: String, default: '' },
  status: { type: String, enum: ['pending','accepted','rejected','cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SwapRequest', SwapRequestSchema);
