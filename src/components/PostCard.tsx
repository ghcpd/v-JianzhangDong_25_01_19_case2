/**
 * =============================================================================
 * POST CARD COMPONENT
 * =============================================================================
 * 
 * Card component for displaying a single post in the feed.
 * Designed for quick scanning and efficient content consumption.
 * 
 * Design Decisions:
 * - Card-based layout with subtle shadow for depth
 * - Vote buttons on the left for quick access
 * - Post metadata (community, author, time) in compact header
 * - Title is the most prominent element (larger font, bolder)
 * - Content preview truncated to 3 lines to encourage clicking
 * - Tags displayed as colored chips for visual categorization
 * - Comment count and share actions in footer
 * - Hover state indicates interactivity
 * - Edit/Delete buttons shown only for user's own posts
 */

import React from 'react';
import { Post } from '../types';
import { useForum } from '../context/ForumContext';
import { formatRelativeTime } from '../data/mockData';
import VoteButtons from './VoteButtons';
import './PostCard.css';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { 
    state,
    votePost, 
    selectPost, 
    getCommunity, 
    getTag,
    openEditModal,
    openDeleteConfirm 
  } = useForum();

  const community = getCommunity(post.communityId);
  
  // Check if current user is the author (for edit/delete permissions)
  const isAuthor = post.authorId === state.currentUser.id;

  /**
   * Handle clicking on the post card
   * Opens the full post view with comments
   */
  const handlePostClick = (e: React.MouseEvent) => {
    // Don't open post if clicking on buttons or vote area
    const target = e.target as HTMLElement;
    if (target.closest('.vote-buttons') || 
        target.closest('.post-actions') ||
        target.closest('button')) {
      return;
    }
    selectPost(post);
  };

  /**
   * Handle vote on this post
   */
  const handleVote = (vote: 'up' | 'down' | null) => {
    votePost(post.id, vote);
  };

  /**
   * Handle edit button click
   */
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    openEditModal(post);
  };

  /**
   * Handle delete button click
   */
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    openDeleteConfirm(post.id);
  };

  return (
    <article 
      className="post-card"
      onClick={handlePostClick}
      role="button"
      tabIndex={0}
      aria-label={`Post: ${post.title}`}
    >
      {/* Vote buttons section */}
      <div className="post-vote-section">
        <VoteButtons
          score={post.score}
          userVote={post.userVote}
          onVote={handleVote}
        />
      </div>

      {/* Main content section */}
      <div className="post-content-section">
        {/* Post header with metadata */}
        <div className="post-meta">
          {/* Community info */}
          {community && (
            <span className="post-community">
              <span className="community-icon">{community.icon}</span>
              <span className="community-name">{community.name}</span>
            </span>
          )}
          <span className="meta-separator">•</span>
          {/* Author info */}
          <span className="post-author">
            Posted by <strong>{post.authorName}</strong>
          </span>
          <span className="meta-separator">•</span>
          {/* Timestamp */}
          <span className="post-time" title={new Date(post.createdAt).toLocaleString()}>
            {formatRelativeTime(post.createdAt)}
          </span>
          {/* Edited indicator */}
          {post.updatedAt > post.createdAt && (
            <>
              <span className="meta-separator">•</span>
              <span className="post-edited" title={`Edited ${new Date(post.updatedAt).toLocaleString()}`}>
                (edited)
              </span>
            </>
          )}
        </div>

        {/* Post title */}
        <h2 className="post-title">{post.title}</h2>

        {/* Post content preview */}
        <p className="post-preview">{post.content}</p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map(tagId => {
              const tag = getTag(tagId);
              return tag ? (
                <span 
                  key={tag.id}
                  className="post-tag"
                  style={{ 
                    '--tag-color': tag.color,
                    '--tag-bg': `${tag.color}20`
                  } as React.CSSProperties}
                >
                  {tag.name}
                </span>
              ) : null;
            })}
          </div>
        )}

        {/* Post footer with actions */}
        <div className="post-footer">
          {/* Comment count */}
          <button className="footer-action comment-action">
            <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            <span>{post.commentCount} Comments</span>
          </button>

          {/* Share button */}
          <button className="footer-action share-action">
            <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
            </svg>
            <span>Share</span>
          </button>

          {/* Author-only actions: Edit and Delete */}
          {isAuthor && (
            <div className="post-actions">
              <button 
                className="footer-action edit-action"
                onClick={handleEdit}
                aria-label="Edit post"
              >
                <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                <span>Edit</span>
              </button>
              <button 
                className="footer-action delete-action"
                onClick={handleDelete}
                aria-label="Delete post"
              >
                <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                </svg>
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default PostCard;
