/**
 * =============================================================================
 * CREATE POST MODAL COMPONENT
 * =============================================================================
 * 
 * Modal dialog for creating new posts.
 * 
 * Design Decisions:
 * - Modal overlay with centered card for focus
 * - Clear form layout with labels above inputs
 * - Community selection as dropdown for required field
 * - Tag selection as multi-select chips for optional categorization
 * - Character count for title (limit 300)
 * - Textarea for content with proper sizing
 * - Form validation with visual feedback
 * - Cancel and Submit buttons with clear hierarchy
 * - Escape key closes modal for keyboard users
 * - Click outside modal closes it
 */

import React, { useState, useEffect, useRef } from 'react';
import { useForum } from '../context/ForumContext';
import './CreatePostModal.css';

const CreatePostModal: React.FC = () => {
  const { state, closeCreateModal, createPost } = useForum();
  const modalRef = useRef<HTMLDivElement>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [communityId, setCommunityId] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ title?: string; content?: string; community?: string }>({});

  // Focus trap and escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCreateModal();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [closeCreateModal]);

  /**
   * Handle clicking outside the modal to close
   */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeCreateModal();
    }
  };

  /**
   * Toggle a tag selection
   */
  const handleTagToggle = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  /**
   * Validate form and submit
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const newErrors: typeof errors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 300) {
      newErrors.title = 'Title must be 300 characters or less';
    }
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }
    if (!communityId) {
      newErrors.community = 'Please select a community';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create the post
    createPost({
      title: title.trim(),
      content: content.trim(),
      communityId,
      tags: selectedTags
    });

    // Modal will be closed by context after successful creation
  };

  if (!state.isCreateModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        {/* Modal header */}
        <div className="modal-header">
          <h2 id="modal-title">Create a Post</h2>
          <button 
            className="modal-close"
            onClick={closeCreateModal}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Modal body with form */}
        <form onSubmit={handleSubmit} className="post-form">
          {/* Community selection */}
          <div className="form-group">
            <label htmlFor="community">Community *</label>
            <select
              id="community"
              value={communityId}
              onChange={(e) => {
                setCommunityId(e.target.value);
                setErrors(prev => ({ ...prev, community: undefined }));
              }}
              className={errors.community ? 'error' : ''}
            >
              <option value="">Choose a community</option>
              {state.communities.map(community => (
                <option key={community.id} value={community.id}>
                  {community.icon} {community.name}
                </option>
              ))}
            </select>
            {errors.community && <span className="error-message">{errors.community}</span>}
          </div>

          {/* Title input */}
          <div className="form-group">
            <label htmlFor="title">
              Title *
              <span className="char-count">{title.length}/300</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors(prev => ({ ...prev, title: undefined }));
              }}
              placeholder="An interesting, specific title"
              className={errors.title ? 'error' : ''}
              maxLength={300}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          {/* Content textarea */}
          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setErrors(prev => ({ ...prev, content: undefined }));
              }}
              placeholder="Share your thoughts, questions, or start a discussion..."
              className={errors.content ? 'error' : ''}
              rows={8}
            />
            {errors.content && <span className="error-message">{errors.content}</span>}
          </div>

          {/* Tags selection */}
          <div className="form-group">
            <label>Tags (optional)</label>
            <div className="tag-selection">
              {state.tags.map(tag => (
                <button
                  key={tag.id}
                  type="button"
                  className={`tag-option ${selectedTags.includes(tag.id) ? 'selected' : ''}`}
                  onClick={() => handleTagToggle(tag.id)}
                  style={{
                    '--tag-color': tag.color,
                    '--tag-bg': `${tag.color}20`
                  } as React.CSSProperties}
                >
                  {selectedTags.includes(tag.id) && <span className="check-mark">✓</span>}
                  {tag.name}
                </button>
              ))}
            </div>
          </div>

          {/* Form actions */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={closeCreateModal}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
