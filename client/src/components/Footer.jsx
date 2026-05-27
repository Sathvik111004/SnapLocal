/**
 * Footer Component
 * 
 * Provides a beautifully styled base footer with deep blue styling,
 * policy hyperlinks, and social links matching the second reference screenshot.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Centered policy and page navigation links */}
      <div className="footer-nav">
        <Link to="/blog" className="footer-nav-link">Blog</Link>
        <span style={{ color: 'rgba(255,255,255,0.1)' }}>•</span>
        <Link to="/contact" className="footer-nav-link">Contact Us</Link>
        <span style={{ color: 'rgba(255,255,255,0.1)' }}>•</span>
        <a href="#terms" className="footer-nav-link">Terms and Conditions & Guidelines</a>
        <span style={{ color: 'rgba(255,255,255,0.1)' }}>•</span>
        <a href="#privacy" className="footer-nav-link">Privacy and Security</a>
        <span style={{ color: 'rgba(255,255,255,0.1)' }}>•</span>
        <a href="mailto:support@snaplocalapp.com" className="footer-nav-link">support@snaplocalapp.com</a>
      </div>

      {/* Floating social links */}
      <div className="footer-socials">
        <div className="social-icons-row" style={{ justifyContent: 'center' }}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Facebook">
            <Facebook size={15} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="Instagram">
            <Instagram size={15} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="LinkedIn">
            <Linkedin size={15} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="X (Twitter)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-circle-btn" aria-label="YouTube">
            <Youtube size={15} />
          </a>
        </div>
      </div>

      {/* Copyright branding */}
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Sayrchlocal Enterprises Private Limited. All Rights Reserved. SnapLocal is a registered trademark.
      </p>
    </footer>
  );
}
