# SnapLocal - Hyperlocal Social Platform Landing Website

> 🎓 **Summer Internship Project**
> This repository houses the SnapLocal Hyperlocal Platform Landing Website, fully designed and implemented as part of my **Summer Internship**.

A complete, high-end MERN (MongoDB, Express, React, Node.js) stack website built from scratch. It functions as a premium, interactive landing page for the **SnapLocal** hyperlocal platform, featuring a database-backed Blog section (read-only) and a Contact Us form that persists submissions directly to MongoDB.

The entire layout, color tokens, and components have been reconstructed to closely match the reference screenshots in `SnapLocal SS.pdf`.

---

## 🛠️ Technology Stack

- **Frontend:** React (Vite-powered, SPA routing via `react-router-dom`, standard responsive **Vanilla CSS**).
- **Backend:** Node.js + Express.
- **Database:** MongoDB (using `mongoose` schemas).
- **Security:** Helmet headers, IP request rate-limiters (global + strict contact form limiters), XSS HTML entity encoders, and strict CORS.
- **Runners:** `concurrently` (runs frontend and backend servers together).

---

## 📂 Directory Structure

```
SnapLocal Website/
├── package.json               # Root scripts & dev-runner config
├── README.md                  # Guideline and documentation
├── SnapLocal SS.pdf           # Original design reference
├── server/                    # Node.js Express server
│   ├── package.json           # Backend package configuration
│   ├── .env.example           # Backend config template
│   ├── server.js              # Server entry point & DB connector
│   ├── seed.js                # Blog database auto-seeder
│   ├── models/
│   │   ├── Blog.js            # Blog schema structure
│   │   └── Contact.js         # Contact submission schema
│   └── routes/
│       ├── blog.js            # GET routes for blog articles
│       └── contact.js         # POST route for user contact submissions
└── client/                    # Vite React client
    ├── package.json           # Frontend package configuration
    ├── index.html
    ├── src/
    │   ├── main.jsx           # React app mount
    │   ├── App.jsx            # App router paths
    │   ├── App.css            # Styling reset anchor
    │   ├── index.css          # Core Design System, grid layouts & animations
    │   ├── components/
    │   │   ├── NavBar.jsx     # Glassmorphic top navigation header
    │   │   ├── Footer.jsx     # Policy and social links footer
    │   │   ├── PhoneMockup.jsx# Customizable CSS smartphone mockup
    │   │   └── Modal.jsx      # Reusable glassmorphic modal overlay
    │   └── pages/
    │       ├── Home.jsx       # Home landing page (Features diagram, carousel, FAQ accordion)
    │       ├── Blog.jsx       # Dynamic blog articles grid (connected to backend)
    │       ├── BlogPost.jsx   # Article detail reader (strictly read-only)
    │       └── ContactUs.jsx  # validated Contact Form (posts to MongoDB)
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your system:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MongoDB** (A local instance running on `mongodb://127.0.0.1:27017/snaplocal` or a MongoDB Atlas URI)

---

### Step 1: Install Dependencies
Run the install command in the root folder to download package assets for the root runner, backend server, and frontend client:
```bash
npm run install-all
```

---

### Step 2: Set Environment Variables (Optional)
By default, the application is pre-configured with secure localhost fallbacks (`127.0.0.1:27017` for DB and ports `5001` / `3000` for API / Client). 
If you want to customize them, create a `.env` file in the `server/` directory:
```bash
# Inside SnapLocal Website/server/
cp .env.example .env
```

---

### Step 3: Run the Application
Start both the Express backend and the Vite frontend concurrently in development mode:
```bash
npm run dev
```

The terminal will launch:
- 🚀 **Express Server:** http://127.0.0.1:5001
- 💻 **React Client:** http://localhost:3000

---

## ✨ Features & Micro-Interactions

1. **Circular Neighborhood Features Explorer (Home Page):**
   - Renders 10 location features (Local Groups, Polls, Events, Coupons, Jobs, Safety, Buy & Sell, etc.) arranged in a floating circle around a central phone mockup with SVG dotted connecting lines.
   - **Clicking any feature node** pops open an elegant **glassmorphic Modal** explaining how that specific feature is routed inside the app.
2. **Inside the App UI Carousel (Home Page):**
   - Interactive horizontal slider presenting high-fidelity mock screens of 5 form screens inside the app.
   - Cycles automatically every 4.5 seconds or manually on clicking the pink indicator bullets.
3. **Animated FAQ Accordion (Home Page):**
   - Left side features a thinking character mockup with a glowing, pulsing yellow lightbulb.
   - Right side lists 6 frequently asked questions. Clicking a question smoothly expands the answer panel with a sliding height animation and rotates the chevron.
4. **Dynamic Blog Grid (Blog Page):**
   - Fetches and renders seeded blog cards directly from MongoDB.
   - Includes custom breadcrumbs, metadata rows, category badges, and smooth scale-up transitions on hovering card images.
5. **Read-Only Blog Post (BlogPost Page):**
   - Provides a detailed article reader. In alignment with constraints, no edit, delete, or commenting features are exposed.
6. **MongoDB Contact Form (Contact Us Page):**
   - Forms include strict client-side format checks (validating phone numbers, email regexes, and character limits) before hitting the API.
   - Displays a custom-animated **Success/Failure Modal popup** upon submission, strictly avoiding browser native blocking alert popups.
   - Submissions are fully escaped to avoid XSS injections and saved safely to MongoDB.

---

## 🔒 Security Hardening

- **Helmet Protection:** Express routes automatically inject HTTP security headers to protect from header attacks.
- **Port Security:** Dev servers bind strictly to the local loopback `127.0.0.1` and avoid binding to the public `0.0.0.0` interface.
- **Strict CORS filter:** The backend explicitly rejects requests coming from outside the designated local client.
- **Spam / Bot Protection:**
  - **Body Size Caps:** JSON requests are capped at `10kb` to avoid buffer overload DOS attacks.
  - **API Rate Limiter:** Restricts users to 100 hits per 15 minutes globally.
  - **Submit Rate Limiter:** A tighter window locks the `/api/contact` endpoint to 5 requests per 30 minutes per IP to fully mitigate spam-bots.
- **Cross-Site Scripting (XSS) Mitigation:**
  - All input fields on the contact form escape special HTML entities (`<`, `>`, `"`, `'`, `/`, `&`) in the router before saving to the database.
  - React frontend relies on JSX auto-escaping, completely omitting unsafe assignments like `dangerouslySetInnerHTML`.
