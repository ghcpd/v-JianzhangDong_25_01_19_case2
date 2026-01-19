import React from 'react';
import clsx from 'clsx';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  voteState: number;
  onVote: (delta: number) => void;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  expanded?: boolean;
}

const formatTime = (timestamp: number) => {
  const diff = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

export const PostCard: React.FC<PostCardProps> = ({ post, voteState, onVote, onView, onEdit, onDelete, expanded }) => {
  const displayScore = post.score + voteState;

  return (
    <div className="post-card">
      <div className="vote-box" aria-label="vote controls">
        <button
          className={clsx('vote-btn', { 'active-up': voteState === 1 })}
          onClick={() => onVote(voteState === 1 ? 0 : 1)}
          aria-pressed={voteState === 1}
        >
          ▲
        </button>
        <div className="score">{displayScore}</div>
        <button
          className={clsx('vote-btn', { 'active-down': voteState === -1 })}
          onClick={() => onVote(voteState === -1 ? 0 : -1)}
          aria-pressed={voteState === -1}
        >
          ▼
        </button>
      </div>
      <div className="post-body">
        <h3>{post.title}</h3>
        <div className="meta">
          <span className="community">{post.community}</span>
          <span>{formatTime(post.createdAt)}</span>
          {post.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 8, color: '#111827', lineHeight: 1.6 }}>
          {expanded ? post.content : `${post.content.slice(0, 160)}${post.content.length > 160 ? '…' : ''}`}
        </div>
        <div className="actions">
          <button className="button ghost" type="button" onClick={onView}>
            {expanded ? 'Hide discussion' : 'Open discussion'}
          </button>
          <button className="button ghost" type="button" onClick={onEdit}>
            Edit
          </button>
          <button className="button danger" type="button" onClick={onDelete}>
            Delete
          </button>
          <span style={{ color: '#6b7280', fontSize: 13, marginLeft: 'auto' }}>
            {post.comments.length} comments
          </span>
        </div>
      </div>
    </div>
  );
};
