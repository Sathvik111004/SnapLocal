/**
 * PhoneMockup Component
 * 
 * Renders a high-fidelity CSS smartphone frame.
 * Inject any custom react views inside the screen viewport.
 */
import React from 'react';

export default function PhoneMockup({ children, className = '' }) {
  return (
    <div className={`phone-mockup-wrapper ${className}`}>
      {/* Structural Outer Frame & Bezel */}
      <div className="phone-outer-frame">
        {/* Dynamic Screen viewport */}
        <div className="phone-screen">
          {children}
        </div>
      </div>
    </div>
  );
}
