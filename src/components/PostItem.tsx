/**
 * PostItem Component
 * 
 * Individual post card in the feed view.
 * 
 * Features:
 * - Voting system with upvote/downvote buttons
 * - Post metadata (author, community, timestamp)
 * - Tags display
 * - Edit and delete actions for own posts
 * - Click to view full post details
 * 
 * Design Decisions:
 * - Card layout with clear visual separation
 * - Voting panel on the left for easy interaction (Reddit-style)
 * - Subtle hover effects for interactivity feedback
 * - Color coding for votes (orange for upvote, blue for downvote)
 */

import React from 'react';
import { Post, VoteStatus } from '../types';

interface PostItemProps {
  post: Post;
  currentUserId: string;
  userVote: VoteStatus;
  onVote: (postId: string, voteType: 'upvote' | 'downvote') => void;
  onEdit: (post: Post) => void;
  onDelete: (postId: string) => void;
  onClick: (post: Post) => void;
}

const PostItem: React.FC<PostItemProps> = ({
  post,
  currentUserId,
  userVote,
  onVote,
  onEdit,
  onDelete,
  onClick,
}) => {
  // Calculate net score
  const score = post.upvotes - post.downvotes;
  
  // Check if current user owns this post
  const isOwner = post.author.id === currentUserId;

  // Format timestamp
  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      onDelete(post.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(post);
  };

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    onVote(post.id, 'upvote');
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    onVote(post.id, 'downvote');
  };

  return (
    <div className="post-item" onClick={() => onClick(post)}>
      {/* Voting Panel - Left side with vertical layout */}
      <div className="vote-panel">
        <button
          className={`vote-btn ${userVote === 'upvote' ? 'active-upvote' : ''}`}
          onClick={handleUpvote}
          aria-label="Upvote"
        >
          ▲
        </button>
        <span className={`vote-score ${score > 0 ? 'positive' : score < 0 ? 'negative' : ''}`}>
          {score}
        </span>
        <button
          className={`vote-btn ${userVote === 'downvote' ? 'active-downvote' : ''}`}
          onClick={handleDownvote}
          aria-label="Downvote"
        >
          ▼
        </button>
      </div>

      {/* Post Content - Right side */}
      <div className="post-content">
        {/* Post Header with metadata */}
        <div className="post-header">
          <span className="community-badge">{post.community.name}</span>
          <span className="post-meta">
            Posted by <strong>{post.author.username}</strong> · {formatTimestamp(post.createdAt)}
          </span>
        </div>

        {/* Post Title */}
        <h3 className="post-title">{post.title}</h3>

        {/* Post Content Preview (truncated) */}
        <p className="post-preview">
          {post.content.length > 200
            ? post.content.substring(0, 200) + '...'
            : post.content}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Post Footer with actions */}
        <div className="post-footer">
          <span className="comment-count">💬 {post.commentCount} comments</span>
          
          {/* Owner Actions */}
          {isOwner && (
            <div className="post-actions">
              <button className="action-btn edit-btn" onClick={handleEdit}>
                ✏️ Edit
              </button>
              <button className="action-btn delete-btn" onClick={handleDelete}>
                🗑️ Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostItem;
