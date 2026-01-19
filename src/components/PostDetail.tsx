/**
 * PostDetail Component
 * 
 * Full view of a post with all its content and nested comments.
 * 
 * Features:
 * - Full post content display
 * - Voting on the post
 * - Comment creation
 * - Nested comment display with replies
 * - Back navigation to post list
 * 
 * Design Decisions:
 * - Clear visual separation between post and comments
 * - Comment input field prominently placed
 * - Hierarchical comment display with indentation
 * - Consistent styling with post list for familiarity
 */

import React, { useState } from 'react';
import Comment from './Comment';
import { Post, Comment as CommentType, VoteStatus, User } from '../types';

interface PostDetailProps {
  post: Post;
  comments: CommentType[];
  currentUser: User;
  userPostVote: VoteStatus;
  userCommentVotes: Map<string, VoteStatus>;
  onClose: () => void;
  onPostVote: (postId: string, voteType: 'upvote' | 'downvote') => void;
  onCommentVote: (commentId: string, voteType: 'upvote' | 'downvote') => void;
  onAddComment: (postId: string, content: string) => void;
  onReply: (parentId: string, content: string) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({
  post,
  comments,
  currentUser,
  userPostVote,
  userCommentVotes,
  onClose,
  onPostVote,
  onCommentVote,
  onAddComment,
  onReply,
}) => {
  const [commentContent, setCommentContent] = useState('');

  const score = post.upvotes - post.downvotes;

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentContent.trim()) {
      onAddComment(post.id, commentContent);
      setCommentContent('');
    }
  };

  // Build comment tree structure (top-level comments only, replies are nested)
  const topLevelComments = comments.filter(c => !c.parentId);

  return (
    <div className="post-detail-overlay" onClick={onClose}>
      <div className="post-detail-container" onClick={(e) => e.stopPropagation()}>
        {/* Header with back button */}
        <div className="post-detail-header">
          <button className="back-btn" onClick={onClose}>
            ← Back to Feed
          </button>
        </div>

        {/* Post Content Section */}
        <div className="post-detail-content">
          <div className="post-detail-main">
            {/* Post Metadata */}
            <div className="post-detail-meta">
              <span className="community-badge">{post.community.name}</span>
              <span className="post-meta">
                Posted by <strong>{post.author.username}</strong> · {formatTimestamp(post.createdAt)}
              </span>
            </div>

            {/* Post Title */}
            <h1 className="post-detail-title">{post.title}</h1>

            {/* Post Tags */}
            {post.tags.length > 0 && (
              <div className="post-tags">
                {post.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Post Full Content */}
            <div className="post-detail-text">{post.content}</div>

            {/* Post Voting */}
            <div className="post-detail-votes">
              <button
                className={`vote-btn ${userPostVote === 'upvote' ? 'active-upvote' : ''}`}
                onClick={() => onPostVote(post.id, 'upvote')}
              >
                ▲ Upvote
              </button>
              <span className={`vote-score ${score > 0 ? 'positive' : score < 0 ? 'negative' : ''}`}>
                {score} points
              </span>
              <button
                className={`vote-btn ${userPostVote === 'downvote' ? 'active-downvote' : ''}`}
                onClick={() => onPostVote(post.id, 'downvote')}
              >
                ▼ Downvote
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="comments-section">
            <h2 className="comments-title">
              {post.commentCount} Comment{post.commentCount !== 1 ? 's' : ''}
            </h2>

            {/* Add Comment Form */}
            <form className="add-comment-form" onSubmit={handleCommentSubmit}>
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="What are your thoughts?"
                rows={4}
                required
              />
              <button type="submit" className="btn btn-primary">
                Comment
              </button>
            </form>

            {/* Comments List */}
            <div className="comments-list">
              {topLevelComments.length === 0 ? (
                <p className="no-comments">No comments yet. Be the first to comment!</p>
              ) : (
                topLevelComments.map(comment => (
                  <Comment
                    key={comment.id}
                    comment={comment}
                    currentUser={currentUser}
                    userVote={userCommentVotes.get(comment.id) || null}
                    onVote={onCommentVote}
                    onReply={onReply}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
