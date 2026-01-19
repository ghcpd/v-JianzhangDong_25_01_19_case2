/**
 * =============================================================================
 * COMMENT COMPONENT
 * =============================================================================
 * 
 * Individual comment component with support for nested replies.
 * Uses recursion to render comment threads.
 * 
 * Design Decisions:
 * - Left border indicates nesting level with color variation
 * - Horizontal vote buttons for compact layout
 * - Reply button expands inline reply form
 * - Nested comments are indented (24px per level)
 * - Maximum nesting depth of 5 to prevent excessive indentation
 * - Collapse/expand functionality for long threads
 * - Author name and timestamp in compact header
 */

import React, { useState } from 'react';
import { Comment as CommentType } from '../types';
import { useForum } from '../context/ForumContext';
import { formatRelativeTime } from '../data/mockData';
import VoteButtons from './VoteButtons';
import './CommentItem.css';

interface CommentItemProps {
  comment: CommentType;
  allComments: CommentType[];
  depth?: number;
}

// Maximum nesting depth to prevent excessive indentation
const MAX_DEPTH = 5;

const CommentItem: React.FC<CommentItemProps> = ({ 
  comment, 
  allComments, 
  depth = 0 
}) => {
  const { state, voteComment, addComment } = useForum();
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Get direct replies to this comment
  const replies = allComments.filter(c => c.parentId === comment.id);

  // Check if this is the current user's comment
  const isAuthor = comment.authorId === state.currentUser.id;

  /**
   * Handle vote on this comment
   */
  const handleVote = (vote: 'up' | 'down' | null) => {
    voteComment(comment.id, vote);
  };

  /**
   * Handle submitting a reply
   */
  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyContent.trim()) {
      addComment(comment.postId, replyContent.trim(), comment.id);
      setReplyContent('');
      setIsReplying(false);
    }
  };

  /**
   * Cancel reply
   */
  const handleCancelReply = () => {
    setReplyContent('');
    setIsReplying(false);
  };

  return (
    <div 
      className={`comment-item depth-${Math.min(depth, MAX_DEPTH)}`}
      style={{ '--depth': depth } as React.CSSProperties}
    >
      {/* Collapse/expand line for nested comments */}
      {depth > 0 && (
        <button 
          className="collapse-line"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? 'Expand comment' : 'Collapse comment'}
          title={isCollapsed ? 'Click to expand' : 'Click to collapse'}
        />
      )}

      <div className="comment-content">
        {/* Comment header with author info */}
        <div className="comment-header">
          <span className={`comment-author ${isAuthor ? 'is-op' : ''}`}>
            {comment.authorName}
            {isAuthor && <span className="op-badge">you</span>}
          </span>
          <span className="comment-separator">•</span>
          <span 
            className="comment-time"
            title={new Date(comment.createdAt).toLocaleString()}
          >
            {formatRelativeTime(comment.createdAt)}
          </span>
          {comment.updatedAt > comment.createdAt && (
            <>
              <span className="comment-separator">•</span>
              <span className="comment-edited">(edited)</span>
            </>
          )}
        </div>

        {/* Comment body - collapsed or expanded */}
        {isCollapsed ? (
          <button 
            className="collapsed-placeholder"
            onClick={() => setIsCollapsed(false)}
          >
            <span>[+]</span> {replies.length > 0 
              ? `${replies.length + 1} comments collapsed` 
              : 'Comment collapsed'}
          </button>
        ) : (
          <>
            {/* Comment text */}
            <p className="comment-text">{comment.content}</p>

            {/* Comment actions */}
            <div className="comment-actions">
              {/* Horizontal vote buttons */}
              <VoteButtons
                score={comment.score}
                userVote={comment.userVote}
                onVote={handleVote}
                horizontal
              />

              {/* Reply button - only show if under max depth */}
              {depth < MAX_DEPTH && (
                <button 
                  className="reply-btn"
                  onClick={() => setIsReplying(!isReplying)}
                >
                  <svg viewBox="0 0 24 24" className="reply-icon" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Reply
                </button>
              )}

              {/* Collapse button for top-level comments */}
              {depth === 0 && replies.length > 0 && (
                <button 
                  className="collapse-btn"
                  onClick={() => setIsCollapsed(true)}
                >
                  Collapse
                </button>
              )}
            </div>

            {/* Reply form */}
            {isReplying && (
              <form className="reply-form" onSubmit={handleReplySubmit}>
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder={`Reply to ${comment.authorName}...`}
                  rows={3}
                  autoFocus
                />
                <div className="reply-actions">
                  <button type="button" className="btn-cancel" onClick={handleCancelReply}>
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn-submit"
                    disabled={!replyContent.trim()}
                  >
                    Reply
                  </button>
                </div>
              </form>
            )}

            {/* Nested replies */}
            {replies.length > 0 && (
              <div className="comment-replies">
                {replies.map(reply => (
                  <CommentItem
                    key={reply.id}
                    comment={reply}
                    allComments={allComments}
                    depth={depth + 1}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CommentItem;
