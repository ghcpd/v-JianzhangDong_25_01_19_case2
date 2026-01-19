/**
 * =============================================================================
 * EDIT POST MODAL COMPONENT
 * =============================================================================
 * 
 * Modal dialog for editing existing posts.
 * Similar to CreatePostModal but pre-populated with existing data.
 * 
 * Design Decisions:
 * - Same visual design as create modal for consistency
 * - Pre-populated fields with current post data
 * - Community cannot be changed after creation (design choice)
 * - Clear indication this is editing, not creating
 * - Same validation rules as creation
 */

import React, { useState, useEffect } from 'react';
import { useForum } from '../context/ForumContext';
import './CreatePostModal.css'; // Reuse same styles

const EditPostModal: React.FC = () => {
  const { state, closeEditModal, updatePost, getCommunity } = useForum();
  const { editingPost } = state;

  // Form state - initialized from editing post
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});

  // Initialize form when editing post changes
  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setSelectedTags(editingPost.tags);
      setErrors({});
    }
  }, [editingPost]);

  // Escape key handling
  useEffect(() => {
    if (!state.isEditModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEditModal();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [state.isEditModalOpen, closeEditModal]);

  /**
   * Handle clicking outside the modal to close
   */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeEditModal();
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
    
    if (!editingPost) return;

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

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Update the post
    updatePost(editingPost.id, {
      title: title.trim(),
      content: content.trim(),
      tags: selectedTags
    });

    // Modal will be closed by context after successful update
  };

  if (!state.isEditModalOpen || !editingPost) return null;

  const community = getCommunity(editingPost.communityId);

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        {/* Modal header */}
        <div className="modal-header">
          <h2 id="modal-title">Edit Post</h2>
          <button 
            className="modal-close"
            onClick={closeEditModal}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Modal body with form */}
        <form onSubmit={handleSubmit} className="post-form">
          {/* Community display (not editable) */}
          <div className="form-group">
            <label>Community</label>
            <div className="community-display">
              {community && (
                <>
                  <span className="community-icon">{community.icon}</span>
                  <span className="community-name">{community.name}</span>
                </>
              )}
              <span className="community-locked">(cannot be changed)</span>
            </div>
          </div>

          {/* Title input */}
          <div className="form-group">
            <label htmlFor="edit-title">
              Title *
              <span className="char-count">{title.length}/300</span>
            </label>
            <input
              type="text"
              id="edit-title"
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
            <label htmlFor="edit-content">Content *</label>
            <textarea
              id="edit-content"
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
              onClick={closeEditModal}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPostModal;
