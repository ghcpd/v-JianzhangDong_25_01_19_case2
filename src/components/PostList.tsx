/**
 * =============================================================================
 * POST LIST COMPONENT
 * =============================================================================
 * 
 * Main feed component that displays a list of posts with sorting options.
 * 
 * Design Decisions:
 * - Sorting tabs at top for easy access (Hot, New, Top)
 * - Cards stack vertically with consistent spacing (16px gap)
 * - Empty state shown when no posts match filters
 * - Active sort option highlighted with accent color
 * - Responsive layout adapts to available width
 */

import React from 'react';
import { useForum } from '../context/ForumContext';
import PostCard from './PostCard';
import { SortOption } from '../types';
import './PostList.css';

const PostList: React.FC = () => {
  const { state, getFilteredPosts, setSortBy } = useForum();
  const posts = getFilteredPosts();

  /**
   * Sort options configuration
   * Icon and label for each sort type
   */
  const sortOptions: { value: SortOption; label: string; icon: string }[] = [
    { value: 'hot', label: 'Hot', icon: '🔥' },
    { value: 'new', label: 'New', icon: '✨' },
    { value: 'top', label: 'Top', icon: '📈' }
  ];

  return (
    <div className="post-list">
      {/* Sorting options bar */}
      <div className="sort-bar">
        <div className="sort-options">
          {sortOptions.map(option => (
            <button
              key={option.value}
              className={`sort-btn ${state.filters.sortBy === option.value ? 'active' : ''}`}
              onClick={() => setSortBy(option.value)}
              aria-pressed={state.filters.sortBy === option.value}
            >
              <span className="sort-icon">{option.icon}</span>
              <span className="sort-label">{option.label}</span>
            </button>
          ))}
        </div>
        
        {/* Post count indicator */}
        <span className="post-count">
          {posts.length} post{posts.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Posts feed */}
      <div className="posts-feed">
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          /* Empty state */
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No posts found</h3>
            <p>
              {state.filters.communityId || state.filters.tagId
                ? 'Try clearing your filters or checking a different community.'
                : 'Be the first to create a post!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;
