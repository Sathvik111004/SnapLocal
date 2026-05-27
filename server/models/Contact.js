/**
 * Contact Model Schema
 * 
 * Defines the MongoDB structure for customer contact form submissions.
 * Validates inputs server-side to prevent malformed records or spam attempts.
 */
const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  // Full name of the user filing the inquiry
  name: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
    maxlength: [80, 'Name cannot exceed 80 characters']
  },
  // User email address, validated against regular expression
  email: {
    type: String,
    required: [true, 'Email address is required'],
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please fill a valid email address'
    ]
  },
  // Mobile/Landline phone number, validated for numeric formats
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [
      /^\+?[0-9\s\-()]{7,18}$/,
      'Please fill a valid phone number'
    ]
  },
  // Raw contact message content
  message: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  // Log date of submission
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create Mongoose Model
const Contact = mongoose.model('Contact', ContactSchema);

module.exports = Contact;
