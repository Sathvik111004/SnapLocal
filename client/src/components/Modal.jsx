/**
 * Glassmorphic Modal Component
 * 
 * Replaces native alerts/confirms. Provides an elegant modal overlay
 * with micro-animations and custom contents.
 */
import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, icon: Icon, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* Click propagation stop inside modal content */}
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Render optional SVG icon wrapper */}
        {Icon && (
          <div className="modal-icon-circle">
            <Icon size={28} />
          </div>
        )}

        {/* Modal Title */}
        {title && <h3 className="modal-title">{title}</h3>}

        {/* Modal Main body */}
        <div className="modal-message">
          {children}
        </div>

        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </div>
  );
}
