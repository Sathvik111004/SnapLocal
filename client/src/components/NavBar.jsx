/**
 * NavBar Component
 * 
 * Renders the top navigation header with glassmorphism blending, page links,
 * social connections, language preferences, and a share utility.
 */
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { MapPin, Facebook, Instagram, Linkedin, Youtube, Share2, Globe } from 'lucide-react';

export default function NavBar() {
  const [lang, setLang] = useState('en');

  // Handle Share functionality using modern Web Share API, falling back to clipboard copy
  const handleShare = async () => {
    const shareData = {
      title: 'SnapLocal - Explore Your Neighborhood in One Click',
      text: 'Check out SnapLocal, the hyperlocal neighborhood social platform connecting neighbors!',
      url: window.location.origin
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy origin link to clipboard
        await navigator.clipboard.writeText(window.location.origin);
        // Custom micro-alert instead of native alert
        const notification = document.createElement('div');
        notification.className = 'glass-card';
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.padding = '12px 24px';
        notification.style.color = '#fff';
        notification.style.zIndex = '9999';
        notification.style.fontSize = '14px';
        notification.textContent = 'Website link copied to clipboard!';
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
      }
    } catch (err) {
      console.warn('Sharing failed:', err);
    }
  };

  return (
    <nav className="navbar">
      {/* Brand Logo and Slogan */}
      <Link to="/" className="nav-brand">
        <div className="nav-logo-container">
          <MapPin size={24} className="logo-pin" fill="#ec4899" />
          <span className="logo-text">SNAP LOCAL</span>
        </div>
        <span className="logo-subtext">Explore Your Neighbourhood In One Click</span>
      </Link>

      {/* Navigation Hyperlinks */}
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Blog
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Contact Us
          </NavLink>
        </li>
      </ul>

      {/* Action Buttons: Socials, Language, Share */}
      <div className="nav-actions">
        {/* Social Icons row */}
        <div className="social-icons-row">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Facebook">
            <Facebook size={15} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Instagram">
            <Instagram size={15} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="LinkedIn">
            <Linkedin size={15} />
          </a>
          {/* Custom round X / Twitter button */}
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="X (Twitter)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="YouTube">
            <Youtube size={15} />
          </a>
        </div>

        {/* Styled Select Language selector */}
        <select 
          className="lang-dropdown" 
          value={lang} 
          onChange={(e) => setLang(e.target.value)}
          aria-label="Select Language"
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
          <option value="te">తెలుగు</option>
          <option value="ta">தமிழ்</option>
          <option value="kn">ಕನ್ನಡ</option>
          <option value="ml">മലയാളം</option>
        </select>

        {/* Styled Share trigger */}
        <button className="share-btn" onClick={handleShare} aria-label="Share Website">
          <Share2 size={14} />
          <span>Share</span>
        </button>
      </div>

      {/* Hamburger icon for mobile views */}
      <button className="hamburger" aria-label="Menu" onClick={() => {
        // Toggle active list on mobile
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
          navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
          navLinks.style.flexDirection = 'column';
          navLinks.style.position = 'absolute';
          navLinks.style.top = 'var(--nav-height)';
          navLinks.style.left = '0';
          navLinks.style.width = '100%';
          navLinks.style.background = 'rgba(7, 11, 25, 0.95)';
          navLinks.style.padding = '20px';
          navLinks.style.gap = '15px';
          navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
        }
      }}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
