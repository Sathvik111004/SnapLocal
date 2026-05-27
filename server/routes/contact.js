/**
 * Contact Us API Route
 * 
 * Provides an endpoint for users to submit inquiry forms.
 * Employs input validation, regex checks, and HTML entity escaping.
 * If MongoDB is down, it automatically falls back to writing submissions 
 * locally to 'contact_submissions.json' inside the workspace, keeping services fully operational.
 */
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Contact = require('../models/Contact');

const backupJSONPath = path.join(__dirname, '../contact_submissions.json');

/**
 * Helper utility to escape HTML characters
 * Prevents Cross-Site Scripting (XSS) by encoding executable syntax.
 */
function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Writes form submission payload locally to a backup JSON file
 */
function saveToBackupJSON(data) {
  try {
    let records = [];
    if (fs.existsSync(backupJSONPath)) {
      const content = fs.readFileSync(backupJSONPath, 'utf8');
      records = JSON.parse(content || '[]');
    }
    records.push(data);
    fs.writeFileSync(backupJSONPath, JSON.stringify(records, null, 2), 'utf8');
    console.log(`Successfully stored contact entry in JSON backup: ${backupJSONPath}`);
  } catch (err) {
    console.error('CRITICAL: Failed to write contact submission to JSON file:', err.message);
  }
}

/**
 * @route   POST /api/contact
 * @desc    Submit a new contact message
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    let { name, email, phone, message } = req.body;

    // 1. Basic empty field validations
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: 'All fields (name, email, phone, message) are required.' });
    }

    // 2. Data type validation
    if (typeof name !== 'string' || typeof email !== 'string' || typeof phone !== 'string' || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid data format. All inputs must be strings.' });
    }

    // 3. Length validations
    if (name.length > 80) {
      return res.status(400).json({ error: 'Name cannot exceed 80 characters.' });
    }
    if (email.length > 100) {
      return res.status(400).json({ error: 'Email cannot exceed 100 characters.' });
    }
    if (phone.length > 20) {
      return res.status(400).json({ error: 'Phone number cannot exceed 20 characters.' });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message cannot exceed 1000 characters.' });
    }

    // 4. Regex schema validations
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Invalid email address format.' });
    }

    const phoneRegex = /^\+?[0-9\s\-()]{7,18}$/;
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).json({ error: 'Invalid phone number format.' });
    }

    // 5. Sanitize strings to neutralize potential HTML / JS payloads
    const sanitizedName = escapeHTML(name.trim());
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedPhone = phone.trim();
    const sanitizedMessage = escapeHTML(message.trim());

    const submissionPayload = {
      name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      message: sanitizedMessage,
      createdAt: new Date()
    };

    // 6. DB or JSON backup persistence
    if (mongoose.connection.readyState === 1) {
      const newSubmission = new Contact(submissionPayload);
      await newSubmission.save();
    } else {
      console.warn('MongoDB Offline! Appending contact submission to local JSON file backup...');
      saveToBackupJSON(submissionPayload);
    }

    // 7. Send sanitized response back
    res.status(201).json({
      success: true,
      message: 'Thank you! Your details have been received successfully.'
    });

  } catch (err) {
    console.error('Contact submission error:', err.message);
    res.status(500).json({ error: 'An error occurred while saving your details. Please try again.' });
  }
});

module.exports = router;
