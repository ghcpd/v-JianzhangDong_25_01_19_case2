/**
 * =============================================================================
 * VOTE BUTTONS COMPONENT
 * =============================================================================
 * 
 * Reusable component for upvote/downvote functionality.
 * Used in both posts and comments.
 * 
 * Design Decisions:
 * - Vertical layout mimics Reddit's familiar voting pattern
 * - Color coding: orange for upvote, blue for downvote
 * - Clear active states for user feedback
 * - Compact design that works in tight spaces
 * - Accessible with proper ARIA labels
 * - Score displayed between arrows for quick scanning
 */

import React from 'react';
import { VoteStatus } from '../types';
import { formatNumber } from '../data/mockData';
import './VoteButtons.css';

interface VoteButtonsProps {
  score: number;
  userVote: VoteStatus;
  onVote: (vote: VoteStatus) => void;
  /** Horizontal layout for comments (default vertical for posts) */
  horizontal?: boolean;
}

const VoteButtons: React.FC<VoteButtonsProps> = ({ 
  score, 
  userVote, 
  onVote, 
  horizontal = false 
}) => {
  /**
   * Handle vote click
   * If user clicks same vote again, it removes their vote (toggle behavior)
   */
  const handleUpvote = () => {
    onVote(userVote === 'up' ? null : 'up');
  };

  const handleDownvote = () => {
    onVote(userVote === 'down' ? null : 'down');
  };

  return (
    <div className={`vote-buttons ${horizontal ? 'horizontal' : 'vertical'}`}>
      {/* Upvote button */}
      <button
        className={`vote-btn upvote ${userVote === 'up' ? 'active' : ''}`}
        onClick={handleUpvote}
        aria-label={userVote === 'up' ? 'Remove upvote' : 'Upvote'}
        title="Upvote"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="vote-icon"
          fill="currentColor"
        >
          <path d="M12 4l-8 8h5v8h6v-8h5z" />
        </svg>
      </button>

      {/* Score display */}
      <span 
        className={`vote-score ${userVote === 'up' ? 'upvoted' : ''} ${userVote === 'down' ? 'downvoted' : ''}`}
        title={`${score} points`}
      >
        {formatNumber(score)}
      </span>

      {/* Downvote button */}
      <button
        className={`vote-btn downvote ${userVote === 'down' ? 'active' : ''}`}
        onClick={handleDownvote}
        aria-label={userVote === 'down' ? 'Remove downvote' : 'Downvote'}
        title="Downvote"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="vote-icon"
          fill="currentColor"
        >
          <path d="M12 20l8-8h-5v-8h-6v8h-5z" />
        </svg>
      </button>
    </div>
  );
};

export default VoteButtons;
