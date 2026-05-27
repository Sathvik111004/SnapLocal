/**
 * Main App Component
 * 
 * Sets up routing structure, injects standard NavBar and Footer layouts,
 * and handles base view wrappers.
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import ContactUs from './pages/ContactUs';
import './App.css';

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Navigation Header */}
        <NavBar />

        {/* Dynamic Route Viewport */}
        <div style={{ flexGrow: 1, paddingTop: 'var(--nav-height)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/slug/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<ContactUs />} />
            
            {/* Catch-all fallback redirect to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </div>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}
