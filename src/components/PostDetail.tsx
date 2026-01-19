/**
 * =============================================================================
 * POST DETAIL COMPONENT
 * =============================================================================
 * 
 * Full post view with all content and comment section.
 * Displayed when user clicks on a post card.
 * 
 * Design Decisions:
 * - Back button to return to feed (breadcrumb-style navigation)
 * - Full post content displayed without truncation
 * - Vote buttons prominently on left side
 * - Community and metadata clearly displayed
 * - Comment input at top of comments section
 * - Comments sorted by score (best first)
 * - Clear visual separation between post and comments
 * - Author actions (edit/delete) available for own posts
 */

import React, { useState } from 'react';
import { useForum } from '../context/ForumContext';
import { formatRelativeTime } from '../data/mockData';
import VoteButtons from './VoteButtons';
import CommentItem from './CommentItem';
import './PostDetail.css';

const PostDetail: React.FC = () => {
  const { 
    state, 
    selectPost, 
    votePost, 
    getCommunity, 
    getTag,
    getPostComments,
    addComment,
    openEditModal,
    openDeleteConfirm
  } = useForum();

  const [commentContent, setCommentContent] = useState('');

  const { selectedPost } = state;
  
  if (!selectedPost) return null;

  const community = getCommunity(selectedPost.communityId);
  const comments = getPostComments(selectedPost.id);
  
  // Get top-level comments (no parent)
  const topLevelComments = comments
    .filter(c => c.parentId === null)
    .sort((a, b) => b.score - a.score); // Sort by score

  const isAuthor = selectedPost.authorId === state.currentUser.id;

  /**
   * Handle back button click
   */
  const handleBack = () => {
    selectPost(null);
  };

  /**
   * Handle voting on the post
   */
  const handleVote = (vote: 'up' | 'down' | null) => {
    votePost(selectedPost.id, vote);
  };

  /**
   * Handle submitting a new comment
   */
  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentContent.trim()) {
      addComment(selectedPost.id, commentContent.trim());
      setCommentContent('');
    }
  };

  /**
   * Handle edit button click
   */
  const handleEdit = () => {
    openEditModal(selectedPost);
  };

  /**
   * Handle delete button click
   */
  const handleDelete = () => {
    openDeleteConfirm(selectedPost.id);
  };

  return (
    <div className="post-detail">
      {/* Back navigation */}
      <button className="back-btn" onClick={handleBack}>
        <svg viewBox="0 0 24 24" className="back-icon" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Posts
      </button>

      {/* Post content */}
      <article className="detail-card">
        {/* Vote section */}
        <div className="detail-vote-section">
          <VoteButtons
            score={selectedPost.score}
            userVote={selectedPost.userVote}
            onVote={handleVote}
          />
        </div>

        {/* Main content */}
        <div className="detail-content-section">
          {/* Post metadata */}
          <div className="detail-meta">
            {community && (
              <span className="detail-community">
                <span className="community-icon">{community.icon}</span>
                <span className="community-name">{community.name}</span>
              </span>
            )}
            <span className="meta-separator">•</span>
            <span className="detail-author">
              Posted by <strong>{selectedPost.authorName}</strong>
            </span>
            <span className="meta-separator">•</span>
            <span 
              className="detail-time"
              title={new Date(selectedPost.createdAt).toLocaleString()}
            >
              {formatRelativeTime(selectedPost.createdAt)}
            </span>
            {selectedPost.updatedAt > selectedPost.createdAt && (
              <>
                <span className="meta-separator">•</span>
                <span 
                  className="detail-edited"
                  title={`Edited ${new Date(selectedPost.updatedAt).toLocaleString()}`}
                >
                  (edited)
                </span>
              </>
            )}
          </div>

          {/* Post title */}
          <h1 className="detail-title">{selectedPost.title}</h1>

          {/* Tags */}
          {selectedPost.tags.length > 0 && (
            <div className="detail-tags">
              {selectedPost.tags.map(tagId => {
                const tag = getTag(tagId);
                return tag ? (
                  <span 
                    key={tag.id}
                    className="detail-tag"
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

          {/* Full post content */}
          <div className="detail-body">
            {selectedPost.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Post actions */}
          <div className="detail-actions">
            <span className="comment-count">
              <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
              {selectedPost.commentCount} Comments
            </span>

            <button className="action-btn share-btn">
              <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
              Share
            </button>

            {/* Author actions */}
            {isAuthor && (
              <>
                <button className="action-btn edit-btn" onClick={handleEdit}>
                  <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  Edit
                </button>
                <button className="action-btn delete-btn" onClick={handleDelete}>
                  <svg viewBox="0 0 24 24" className="action-icon" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </article>

      {/* Comments section */}
      <section className="comments-section">
        <h2 className="comments-header">
          Comments ({selectedPost.commentCount})
        </h2>

        {/* New comment form */}
        <form className="new-comment-form" onSubmit={handleCommentSubmit}>
          <div className="comment-input-wrapper">
            <div className="user-avatar">
              {state.currentUser.username.charAt(0).toUpperCase()}
            </div>
            <textarea
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="What are your thoughts?"
              rows={4}
            />
          </div>
          <div className="comment-form-actions">
            <button 
              type="submit" 
              className="btn-comment"
              disabled={!commentContent.trim()}
            >
              Comment
            </button>
          </div>
        </form>

        {/* Comments list */}
        <div className="comments-list">
          {topLevelComments.length > 0 ? (
            topLevelComments.map(comment => (
              <CommentItem
                key={comment.id}
                comment={comment}
                allComments={comments}
              />
            ))
          ) : (
            <div className="no-comments">
              <p>No comments yet. Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PostDetail;
