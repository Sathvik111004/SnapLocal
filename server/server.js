/**
 * SnapLocal Express Server
 * 
 * Configures a secure, robust Node.js backend.
 * Integrates Helmet headers, CORS filters, request rate limiters, 
 * database connection pools, and automatic sample blog seeding.
 */
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Initialize Express App
const app = express();

// Configure Server Port
const PORT = process.env.PORT || 5001;

// 1. Security Headers Integration via Helmet
// Protects the server from well-known web vulnerabilities by setting headers appropriately
app.use(helmet());

// 2. Strict CORS Configuration
// Restrict requests to trusted frontend origins only
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:3000';
app.use(cors({
  origin: allowedOrigin,
  methods: ['GET', 'POST'],
  credentials: true
}));

// 3. Body Parser with Size Limitations
// Restricts JSON payloads to prevent Buffer Overflow or large request Denial-of-Service (DoS)
app.use(express.json({ limit: '10kb' })); 
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 4. Rate Limiting Protection
// Restricts rapid repeated hits from a single IP to protect server resources
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { error: 'Too many requests from this IP. Please try again after 15 minutes.' },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use('/api', globalLimiter);

// Specific stricter rate limiter for contact form submission to block spam bots
const contactLimiter = rateLimit({
  windowMs: 30 * 60 * 1000, // 30 minutes
  max: 5, // Limit each IP to 5 contact submissions per window
  message: { error: 'Too many contact submissions from this IP. Please try again after 30 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/contact', contactLimiter);

// 5. Database Connection and Auto-Seeder Trigger
const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/snaplocal';
console.log('Attempting to connect to MongoDB database (timeout in 3s)...');

mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 3000 })
  .then(async () => {
    console.log('MongoDB successfully connected.');
    
    // Trigger auto-seeder to make sure blog posts are ready to serve immediately
    try {
      const Blog = require('./models/Blog');
      const count = await Blog.countDocuments();
      if (count === 0) {
        console.log('Blog database is empty. Autoseeding sample posts...');
        const seedDB = require('./seed');
        // We import and run the seed script directly
        await seedDB();
      } else {
        console.log(`Database already populated with ${count} blog posts.`);
      }
    } catch (seedErr) {
      console.error('Database auto-seeding warning:', seedErr.message);
    }
  })
  .catch(err => {
    // Log failure but do not crash process, or fail closed
    console.error('CRITICAL: Database connection failed!', err.message);
  });

// 6. Register API Routers
const blogRoutes = require('./routes/blog');
const contactRoutes = require('./routes/contact');

app.use('/api/blogs', blogRoutes);
app.use('/api/contact', contactRoutes);

// Base Health Check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'SnapLocal backend is operational.' });
});

// 7. Global 404 Route for Unrecognized Endpoints
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// 8. Global Error Handling Middleware (Fails closed and masks details)
app.use((err, req, res, next) => {
  console.error('Unhandled server exception:', err.stack);
  res.status(500).json({ error: 'Internal server error. Please try again later.' });
});

// 9. Start Server - Listening strictly on 127.0.0.1 (Localhost) for secure local testing
const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`==================================================`);
  console.log(`SnapLocal Secure Express Server is online!`);
  console.log(`Host Address: http://127.0.0.1:${PORT}`);
  console.log(`Allowed CORS Origin: ${allowedOrigin}`);
  console.log(`==================================================`);
});
