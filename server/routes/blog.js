/**
 * Blog API Routes
 * 
 * Provides read-only endpoints to fetch blog posts from the database.
 * If MongoDB is not connected, it automatically falls back to serving 
 * fully pre-seeded mock blog articles from memory, ensuring zero connection downtime.
 */
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Blog = require('../models/Blog');

// Fallback in-memory blog database matching our seed data
const fallbackBlogs = [
  {
    _id: 'fallback_id_1',
    title: 'How to Find Affordable Housing in Your Neighborhood',
    slug: 'how-to-find-affordable-housing-in-your-neighborhood',
    summary: 'Discovering budget-friendly rental options and housing leads within your immediate locality does not have to be overwhelming. Learn how hyperlocal networks help connect you directly with local landlords.',
    category: 'Housing',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60',
    author: 'SnapLocal Editorial',
    createdAt: new Date('2026-05-27T06:00:00Z'),
    content: `Finding affordable housing is one of the most critical challenges when moving to a new city or seeking a budget-friendly change. Traditionally, people rely on real estate brokers who charge high commissions or broad online portals filled with outdated listings. 

### The Hyperlocal Edge
The secret to finding the best housing deals is direct community contact. Local landlords, especially senior citizens or independent home owners, often prefer renting to tenants recommended by people they already trust. Here is how you can leverage SnapLocal to secure your next home:

1. **Leverage Local Groups:** Join neighborhood-specific groups to post your requirements. Real neighbors often reply with active leads about vacant portions or upcoming rentals before they hit the open market.
2. **Interact with Local Businesses:** Neighborhood grocery store owners and local merchants are hubs of neighborhood information. Chatting with them can reveal unoccupied flats.
3. **Review Local Bulletins:** Check safety alerts and public groups for announcements regarding shared apartments or co-living spaces.

By cutting out the middleman and negotiating directly with owners, you can save thousands in brokerage fees and discover hidden gems that never appear on standard listing apps.`
  },
  {
    _id: 'fallback_id_2',
    title: 'How to Stay Safe During Rainy and Stormy Seasons',
    slug: 'how-to-stay-safe-during-rainy-and-stormy-seasons',
    summary: 'Monsoon seasons bring heavy rain, waterlogging, and safety hazards. Read about essential neighborhood safety tips, real-time local alert updates, and mutual community assistance procedures.',
    category: 'Safety',
    imageUrl: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&auto=format&fit=crop&q=60',
    author: 'Safety & Resilience Cell',
    createdAt: new Date('2026-05-27T05:00:00Z'),
    content: `Monsoon and stormy weather bring refreshing relief from hot summers, but they also bring seasonal dangers like waterlogged streets, electrical hazards, fallen trees, and vector-borne diseases. Staying safe requires collective neighborhood vigilance and rapid communication.

### Key Household Safety Checklist
Before the heavy downpours begin, ensure your immediate surroundings are secure:
*   **Clear Drains:** Ensure your terrace and courtyard drains are free of dried leaves and debris to prevent localized flooding.
*   **Check Electrical Integrity:** Inspect external wiring. High winds can snap wires, and water leaks can cause short-circuits. Keep battery backups or power banks ready.
*   **Secure Open Spaces:** Anchor loose items on balconies or rooftops that could become dangerous projectiles in storm-force winds.

### Leveraging Hyperlocal Networks For Alerts
During emergencies, municipal response can take time. Hyperlocal safety networks are your fastest defense:
*   **Real-time Waterlogging Updates:** Post and check live updates regarding flooded streets, vehicle breakdowns, or open potholes in your neighborhood.
*   **Emergency Contact Sharing:** Share active contact numbers of local electricians, plumbers, and emergency response teams in community groups.
*   **Senior Citizen Support:** Check in on elderly neighbors who might need medicine, groceries, or support if power outages occur.

Remember, a connected neighborhood is a safe neighborhood. Keep your location-based updates active to warn others about hazardous areas.`
  },
  {
    _id: 'fallback_id_3',
    title: 'Best Ways to Reduce Your Daily Commute and Save Energy',
    slug: 'best-ways-to-reduce-your-daily-commute-and-save-energy',
    summary: 'From local carpooling circles to discovering remote-friendly jobs in your neighborhood, find practical ways to cut travel times, reduce costs, and foster local collaboration.',
    category: 'Community',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=60',
    author: 'Eco-Local Coalition',
    createdAt: new Date('2026-05-27T04:00:00Z'),
    content: `Long commutes are not just exhausting and detrimental to mental health; they also contribute heavily to carbon emissions and fuel expenses. Fostering a hyperlocal lifestyle helps you reclaim lost hours, support local ecosystems, and live sustainably.

### Practical Steps to Shorten Commutes
You can dramatically optimize your transit and energy expenditure by incorporating these shifts:

1. **Join Neighborhood Carpooling:** Connect with neighbors traveling in the same direction. Sharing rides reduces vehicular traffic, cuts fuel bills in half, and builds strong social connections.
2. **Explore Micro-mobility:** For distances under three kilometers, choose electric scooters, bicycles, or walking. It keeps you active and avoids local traffic jams.
3. **Discover Local Employment:** Many businesses and startups prefer hiring local residents to ensure punctuality and reduce employee fatigue. Check local job boards regularly for nearby vacancies.
4. **Support Nearby Businesses:** Buy groceries, hardware, and clothes from local shops instead of traveling to distant megamalls.

By focusing on a hyper-local lifestyle, we reduce transit energy footprints while injecting capital directly back into our local communities.`
  }
];

/**
 * @route   GET /api/blogs
 * @desc    Get all blog posts
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    // Check if MongoDB connection is fully established (readyState === 1)
    if (mongoose.connection.readyState === 1) {
      const blogs = await Blog.find().sort({ createdAt: -1 });
      return res.json(blogs);
    }
    
    // In-memory fallback if MongoDB is not active
    console.warn('MongoDB Offline! Serving in-memory fallback blog grid.');
    res.json(fallbackBlogs);
  } catch (err) {
    console.error('Error fetching blogs:', err.message);
    res.status(500).json({ error: 'Server error. Unable to load blog posts.' });
  }
});

/**
 * @route   GET /api/blogs/slug/:slug
 * @desc    Get a single blog post by its slug
 * @access  Public
 */
router.get('/slug/:slug', async (req, res) => {
  try {
    const slug = req.params.slug.trim().toLowerCase();
    
    if (mongoose.connection.readyState === 1) {
      const blog = await Blog.findOne({ slug });
      if (!blog) {
        return res.status(404).json({ error: 'Blog post not found' });
      }
      return res.json(blog);
    }
    
    // In-memory fallback if MongoDB is not active
    console.warn('MongoDB Offline! Fetching in-memory fallback blog detail.');
    const blog = fallbackBlogs.find(b => b.slug === slug);
    if (!blog) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    
    res.json(blog);
  } catch (err) {
    console.error('Error fetching single blog by slug:', err.message);
    res.status(500).json({ error: 'Server error. Unable to load the blog post.' });
  }
});

module.exports = router;
