/**
 * =============================================================================
 * SIDEBAR COMPONENT
 * =============================================================================
 * 
 * Left sidebar containing community navigation and filtering options.
 * 
 * Design Decisions:
 * - Fixed width (280px) for consistent layout
 * - Scrollable if content exceeds viewport height
 * - Clear visual hierarchy with section headers
 * - Active state highlighting for selected filters
 * - Member counts displayed for social proof
 * - Sticky positioning to stay visible during scroll
 */

import React from 'react';
import { useForum } from '../context/ForumContext';
import { formatNumber } from '../data/mockData';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const { 
    state, 
    setFilterCommunity, 
    setFilterTag,
    selectPost 
  } = useForum();

  /**
   * Handle community selection
   * Clears any selected post and sets community filter
   */
  const handleCommunityClick = (communityId: string | undefined) => {
    selectPost(null); // Return to feed view
    setFilterCommunity(communityId);
  };

  /**
   * Handle tag selection
   * Clears any selected post and sets tag filter
   */
  const handleTagClick = (tagId: string | undefined) => {
    selectPost(null); // Return to feed view
    setFilterTag(tagId);
  };

  return (
    <aside className="sidebar">
      {/* Home link - shows all posts */}
      <div className="sidebar-section">
        <button
          className={`sidebar-home ${!state.filters.communityId && !state.filters.tagId ? 'active' : ''}`}
          onClick={() => {
            handleCommunityClick(undefined);
            handleTagClick(undefined);
          }}
        >
          <span className="home-icon">🏠</span>
          <span>Home</span>
        </button>
      </div>

      {/* Communities section */}
      <div className="sidebar-section">
        <h3 className="section-title">Communities</h3>
        <ul className="community-list">
          {state.communities.map(community => (
            <li key={community.id}>
              <button
                className={`community-item ${state.filters.communityId === community.id ? 'active' : ''}`}
                onClick={() => handleCommunityClick(community.id)}
                title={community.description}
              >
                <span className="community-icon">{community.icon}</span>
                <div className="community-info">
                  <span className="community-name">{community.name}</span>
                  <span className="community-members">
                    {formatNumber(community.memberCount)} members
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags section */}
      <div className="sidebar-section">
        <h3 className="section-title">Filter by Tag</h3>
        <div className="tag-list">
          {state.tags.map(tag => (
            <button
              key={tag.id}
              className={`tag-filter-btn ${state.filters.tagId === tag.id ? 'active' : ''}`}
              onClick={() => handleTagClick(
                state.filters.tagId === tag.id ? undefined : tag.id
              )}
              style={{
                '--tag-color': tag.color,
                '--tag-bg': `${tag.color}15`
              } as React.CSSProperties}
            >
              {tag.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active filters display */}
      {(state.filters.communityId || state.filters.tagId) && (
        <div className="sidebar-section">
          <h3 className="section-title">Active Filters</h3>
          <div className="active-filters">
            {state.filters.communityId && (
              <span className="active-filter">
                {state.communities.find(c => c.id === state.filters.communityId)?.icon}{' '}
                {state.communities.find(c => c.id === state.filters.communityId)?.name}
                <button 
                  className="clear-filter"
                  onClick={() => handleCommunityClick(undefined)}
                  aria-label="Clear community filter"
                >
                  ×
                </button>
              </span>
            )}
            {state.filters.tagId && (
              <span 
                className="active-filter"
                style={{
                  '--tag-color': state.tags.find(t => t.id === state.filters.tagId)?.color
                } as React.CSSProperties}
              >
                {state.tags.find(t => t.id === state.filters.tagId)?.name}
                <button 
                  className="clear-filter"
                  onClick={() => handleTagClick(undefined)}
                  aria-label="Clear tag filter"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Forum rules/info section */}
      <div className="sidebar-section sidebar-rules">
        <h3 className="section-title">Forum Rules</h3>
        <ol className="rules-list">
          <li>Be respectful to others</li>
          <li>No spam or self-promotion</li>
          <li>Stay on topic</li>
          <li>No harassment or hate speech</li>
          <li>Follow content guidelines</li>
        </ol>
      </div>
    </aside>
  );
};

export default Sidebar;
