/**
 * Blog Model Schema
 * 
 * Defines the MongoDB structure for SnapLocal blog posts.
 * Includes fields for slug-based routing, summary snippets, and category filtering.
 */
const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  // The primary title of the blog post
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
    maxlength: [150, 'Title cannot exceed 150 characters']
  },
  // URL-friendly slug identifier (e.g., 'how-to-stay-safe-during-rainy-season')
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  // Brief excerpt summarizing the post contents for preview cards
  summary: {
    type: String,
    required: [true, 'Blog summary is required'],
    trim: true,
    maxlength: [300, 'Summary cannot exceed 300 characters']
  },
  // The full markdown or text content of the article
  content: {
    type: String,
    required: [true, 'Blog content is required']
  },
  // Categorization tag (e.g., 'Community', 'Safety', 'Housing')
  category: {
    type: String,
    required: [true, 'Blog category is required'],
    trim: true,
    default: 'General'
  },
  // Image path or URL representing the post cover
  imageUrl: {
    type: String,
    default: ''
  },
  // Author name or designation
  author: {
    type: String,
    default: 'SnapLocal Team'
  },
  // Date of publication
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create Mongoose Model
const Blog = mongoose.model('Blog', BlogSchema);

module.exports = Blog;
