import React, { useState } from 'react';
import { CommentNode } from '../types';

interface CommentThreadProps {
  comments: CommentNode[];
  onReply: (parentId: string | null, content: string) => void;
}

const formatTime = (timestamp: number) => {
  const diff = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const CommentCard: React.FC<{ node: CommentNode; depth: number; onReply: (id: string, text: string) => void }>
= ({ node, depth, onReply }) => {
  const [replying, setReplying] = useState(false);
  const [text, setText] = useState('');

  const submit = () => {
    if (text.trim().length === 0) return;
    onReply(node.id, text.trim());
    setText('');
    setReplying(false);
  };

  return (
    <div className="comment-card" style={{ marginLeft: depth > 0 ? 6 : 0 }}>
      <div className="comment-meta">
        <strong>{node.author}</strong>
        <span>•</span>
        <span>{formatTime(node.createdAt)}</span>
      </div>
      <div style={{ marginTop: 6, lineHeight: 1.5 }}>{node.content}</div>
      <div className="comment-actions">
        <button className="button ghost" type="button" style={{ padding: '6px 10px' }} onClick={() => setReplying((v) => !v)}>
          Reply
        </button>
      </div>
      {replying && (
        <div style={{ marginTop: 8, display: 'grid', gap: 6 }}>
          <textarea
            className="textarea"
            placeholder="Write a quick reply"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="button primary" type="button" onClick={submit}>
              Post reply
            </button>
            <button className="button ghost" type="button" onClick={() => setReplying(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {node.children && node.children.length > 0 && (
        <div className="comment-thread">
          {node.children.map((child) => (
            <CommentCard key={child.id} node={child} depth={depth + 1} onReply={onReply} />
          ))}
        </div>
      )}
    </div>
  );
};

export const CommentThread: React.FC<CommentThreadProps> = ({ comments, onReply }) => {
  return (
    <div style={{ marginTop: 12 }}>
      {comments.length === 0 && <div className="empty">No comments yet. Start the discussion.</div>}
      {comments.map((comment) => (
        <CommentCard key={comment.id} node={comment} depth={0} onReply={onReply} />
      ))}
    </div>
  );
};
