/**
 * Header Component
 * 
 * Top navigation bar that displays the forum branding and navigation controls.
 * Design Decision: Fixed header with shadow for visual hierarchy and easy access to navigation.
 */

import React from 'react';

interface HeaderProps {
  onCreatePostClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCreatePostClick }) => {
  return (
    <header className="header">
      {/* Logo and branding section */}
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🌐</span>
          <h1 className="logo-text">Community Forum</h1>
        </div>
      </div>

      {/* Action buttons */}
      <div className="header-right">
        <button className="btn btn-primary" onClick={onCreatePostClick}>
          + Create Post
        </button>
      </div>
    </header>
  );
};

export default Header;
