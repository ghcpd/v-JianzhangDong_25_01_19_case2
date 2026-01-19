/**
 * Comment Component
 * 
 * Displays a single comment with nested replies in a tree structure.
 * 
 * Features:
 * - Voting system for comments
 * - Reply functionality
 * - Recursive rendering for nested comments
 * - Visual indentation for reply hierarchy
 * 
 * Design Decisions:
 * - Left border for visual hierarchy
 * - Indentation increases with nesting level
 * - Collapsible replies (can be extended)
 * - Similar voting UI to posts for consistency
 */

import React, { useState } from 'react';
import { Comment as CommentType, VoteStatus, User } from '../types';

interface CommentProps {
  comment: CommentType;
  currentUser: User;
  userVote: VoteStatus;
  onVote: (commentId: string, voteType: 'upvote' | 'downvote') => void;
  onReply: (parentId: string, content: string) => void;
  depth?: number;
}

const Comment: React.FC<CommentProps> = ({
  comment,
  currentUser,
  userVote,
  onVote,
  onReply,
  depth = 0,
}) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const score = comment.upvotes - comment.downvotes;

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyContent.trim()) {
      onReply(comment.id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  // Limit nesting depth for UI purposes
  const maxDepth = 5;
  const currentDepth = Math.min(depth, maxDepth);

  return (
    <div className="comment" style={{ marginLeft: `${currentDepth * 20}px` }}>
      <div className="comment-content">
        {/* Comment Header */}
        <div className="comment-header">
          <span className="comment-author">{comment.author.username}</span>
          <span className="comment-meta">· {formatTimestamp(comment.createdAt)}</span>
        </div>

        {/* Comment Text */}
        <p className="comment-text">{comment.content}</p>

        {/* Comment Actions */}
        <div className="comment-actions">
          {/* Voting */}
          <div className="comment-votes">
            <button
              className={`vote-btn-small ${userVote === 'upvote' ? 'active-upvote' : ''}`}
              onClick={() => onVote(comment.id, 'upvote')}
            >
              ▲
            </button>
            <span className={`vote-score-small ${score > 0 ? 'positive' : score < 0 ? 'negative' : ''}`}>
              {score}
            </span>
            <button
              className={`vote-btn-small ${userVote === 'downvote' ? 'active-downvote' : ''}`}
              onClick={() => onVote(comment.id, 'downvote')}
            >
              ▼
            </button>
          </div>

          {/* Reply Button */}
          <button
            className="reply-btn"
            onClick={() => setShowReplyForm(!showReplyForm)}
          >
            💬 Reply
          </button>
        </div>

        {/* Reply Form */}
        {showReplyForm && (
          <form className="reply-form" onSubmit={handleReplySubmit}>
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write your reply..."
              rows={3}
              required
            />
            <div className="reply-form-actions">
              <button type="button" onClick={() => setShowReplyForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Reply
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Nested Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="comment-replies">
          {comment.replies.map(reply => (
            <Comment
              key={reply.id}
              comment={reply}
              currentUser={currentUser}
              userVote={userVote}
              onVote={onVote}
              onReply={onReply}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;
