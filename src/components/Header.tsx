/**
 * =============================================================================
 * HEADER COMPONENT
 * =============================================================================
 * 
 * The main navigation header for the forum application.
 * 
 * Design Decisions:
 * - Fixed height (56px) for consistent layout
 * - Logo/brand on the left, user info on the right
 * - Subtle shadow for depth separation from content
 * - White background for clean, modern look
 * - Create post button prominently placed for easy access
 */

import React from 'react';
import { useForum } from '../context/ForumContext';
import { formatNumber } from '../data/mockData';
import './Header.css';

const Header: React.FC = () => {
  const { state, openCreateModal } = useForum();

  return (
    <header className="header">
      {/* Logo and brand section */}
      <div className="header-brand">
        <span className="header-logo">💬</span>
        <h1 className="header-title">Community Forum</h1>
      </div>

      {/* Right side actions */}
      <div className="header-actions">
        {/* Create post button - primary action */}
        <button 
          className="create-post-btn"
          onClick={openCreateModal}
          aria-label="Create a new post"
        >
          <span className="btn-icon">+</span>
          <span className="btn-text">Create Post</span>
        </button>

        {/* User info display */}
        <div className="user-info">
          <div className="user-avatar">
            {state.currentUser.username.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <span className="user-name">{state.currentUser.username}</span>
            <span className="user-karma">
              {formatNumber(state.currentUser.karma)} karma
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
