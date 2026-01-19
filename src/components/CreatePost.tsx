/**
 * CreatePost Component
 * 
 * Modal form for creating a new post.
 * Features:
 * - Title and content text inputs
 * - Community selection dropdown
 * - Optional tags (comma-separated)
 * - Form validation
 * 
 * Design Decision: Modal overlay to focus user attention on the creation task.
 * Form fields are clearly labeled with placeholders for guidance.
 */

import React, { useState } from 'react';
import { Post, Community, User } from '../types';

interface CreatePostProps {
  onClose: () => void;
  onSubmit: (post: Omit<Post, 'id' | 'upvotes' | 'downvotes' | 'commentCount' | 'createdAt'>) => void;
  communities: Community[];
  currentUser: User;
}

const CreatePost: React.FC<CreatePostProps> = ({ onClose, onSubmit, communities, currentUser }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCommunity, setSelectedCommunity] = useState<string>(communities[0]?.id || '');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim() || !content.trim() || !selectedCommunity) {
      alert('Please fill in all required fields');
      return;
    }

    const community = communities.find(c => c.id === selectedCommunity);
    if (!community) return;

    // Parse tags (split by comma and trim whitespace)
    const tagArray = tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    onSubmit({
      title,
      content,
      author: currentUser,
      community,
      tags: tagArray,
    });

    // Reset form
    setTitle('');
    setContent('');
    setTags('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create a New Post</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Community Selection */}
          <div className="form-group">
            <label htmlFor="community">Community *</label>
            <select
              id="community"
              value={selectedCommunity}
              onChange={(e) => setSelectedCommunity(e.target.value)}
              required
            >
              {communities.map(community => (
                <option key={community.id} value={community.id}>
                  {community.name}
                </option>
              ))}
            </select>
          </div>

          {/* Title Input */}
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter an interesting title..."
              maxLength={200}
              required
            />
          </div>

          {/* Content Textarea */}
          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your thoughts with the community..."
              rows={8}
              required
            />
          </div>

          {/* Tags Input */}
          <div className="form-group">
            <label htmlFor="tags">Tags (optional)</label>
            <input
              id="tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., javascript, react, tutorial (comma-separated)"
            />
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
