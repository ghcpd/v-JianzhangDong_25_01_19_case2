/**
 * PostList Component
 * 
 * Main feed view that displays a list of posts with sorting and filtering options.
 * 
 * Features:
 * - Sort by Hot, New, or Top
 * - Filter by community
 * - Filter by tags
 * - Real-time updates when posts change
 * 
 * Design Decisions:
 * - Sticky filter bar for easy access while scrolling
 * - Clear visual feedback for active filters
 * - Feed layout optimized for content scanning
 */

import React from 'react';
import PostItem from './PostItem';
import { Post, SortOption, VoteStatus, Community } from '../types';

interface PostListProps {
  posts: Post[];
  communities: Community[];
  currentUserId: string;
  sortBy: SortOption;
  selectedCommunity: string | null;
  selectedTag: string | null;
  userVotes: Map<string, VoteStatus>;
  onSortChange: (sortBy: SortOption) => void;
  onCommunityFilter: (communityId: string | null) => void;
  onTagFilter: (tag: string | null) => void;
  onVote: (postId: string, voteType: 'upvote' | 'downvote') => void;
  onEdit: (post: Post) => void;
  onDelete: (postId: string) => void;
  onPostClick: (post: Post) => void;
}

const PostList: React.FC<PostListProps> = ({
  posts,
  communities,
  currentUserId,
  sortBy,
  selectedCommunity,
  selectedTag,
  userVotes,
  onSortChange,
  onCommunityFilter,
  onTagFilter,
  onVote,
  onEdit,
  onDelete,
  onPostClick,
}) => {
  // Get all unique tags from posts
  const allTags = Array.from(
    new Set(posts.flatMap(post => post.tags))
  ).sort();

  return (
    <div className="post-list-container">
      {/* Filter and Sort Bar */}
      <div className="filter-bar">
        {/* Sort Options */}
        <div className="filter-section">
          <label>Sort by:</label>
          <div className="sort-buttons">
            <button
              className={`filter-btn ${sortBy === 'hot' ? 'active' : ''}`}
              onClick={() => onSortChange('hot')}
            >
              🔥 Hot
            </button>
            <button
              className={`filter-btn ${sortBy === 'new' ? 'active' : ''}`}
              onClick={() => onSortChange('new')}
            >
              🆕 New
            </button>
            <button
              className={`filter-btn ${sortBy === 'top' ? 'active' : ''}`}
              onClick={() => onSortChange('top')}
            >
              ⭐ Top
            </button>
          </div>
        </div>

        {/* Community Filter */}
        <div className="filter-section">
          <label>Community:</label>
          <select
            className="filter-select"
            value={selectedCommunity || ''}
            onChange={(e) => onCommunityFilter(e.target.value || null)}
          >
            <option value="">All Communities</option>
            {communities.map(community => (
              <option key={community.id} value={community.id}>
                {community.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tag Filter */}
        {allTags.length > 0 && (
          <div className="filter-section">
            <label>Tag:</label>
            <select
              className="filter-select"
              value={selectedTag || ''}
              onChange={(e) => onTagFilter(e.target.value || null)}
            >
              <option value="">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>
                  #{tag}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Active Filters Display */}
        {(selectedCommunity || selectedTag) && (
          <div className="active-filters">
            {selectedCommunity && (
              <span className="filter-chip">
                Community: {communities.find(c => c.id === selectedCommunity)?.name}
                <button onClick={() => onCommunityFilter(null)}>×</button>
              </span>
            )}
            {selectedTag && (
              <span className="filter-chip">
                Tag: #{selectedTag}
                <button onClick={() => onTagFilter(null)}>×</button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Posts Feed */}
      <div className="posts-feed">
        {posts.length === 0 ? (
          <div className="empty-state">
            <p>No posts found. Be the first to create one!</p>
          </div>
        ) : (
          posts.map(post => (
            <PostItem
              key={post.id}
              post={post}
              currentUserId={currentUserId}
              userVote={userVotes.get(post.id) || null}
              onVote={onVote}
              onEdit={onEdit}
              onDelete={onDelete}
              onClick={onPostClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default PostList;
