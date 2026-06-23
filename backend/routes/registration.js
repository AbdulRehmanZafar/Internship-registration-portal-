const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');

// POST /api/registrations — Submit a new registration
router.post('/', async (req, res) => {
  try {
    const { name, email, technology } = req.body;

    // Check if email already registered
    const existing = await Registration.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'This email is already registered.' });
    }

    const registration = new Registration({ name, email, technology });
    await registration.save();

    res.status(201).json({
      success: true,
      message: 'Registration submitted successfully!',
      data: registration,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/registrations — Fetch all registrations
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// DELETE /api/registrations/:id — Delete a registration
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Registration.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }
    res.json({ success: true, message: 'Registration deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

module.exports = router;
