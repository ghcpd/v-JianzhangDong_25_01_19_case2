/**
 * =============================================================================
 * DELETE CONFIRMATION MODAL COMPONENT
 * =============================================================================
 * 
 * Modal dialog for confirming post deletion.
 * Prevents accidental deletion of content.
 * 
 * Design Decisions:
 * - Simple, focused dialog with clear messaging
 * - Warning icon and color (red) to indicate destructive action
 * - Clear Cancel and Delete buttons
 * - Delete button in warning color for visibility
 * - Escape key and click outside to cancel
 */

import React, { useEffect } from 'react';
import { useForum } from '../context/ForumContext';
import './DeleteConfirmModal.css';

const DeleteConfirmModal: React.FC = () => {
  const { state, closeDeleteConfirm, confirmDelete } = useForum();

  // Escape key handling
  useEffect(() => {
    if (!state.isDeleteConfirmOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDeleteConfirm();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [state.isDeleteConfirmOpen, closeDeleteConfirm]);

  /**
   * Handle clicking outside the modal to close
   */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeDeleteConfirm();
    }
  };

  /**
   * Handle confirm deletion
   */
  const handleDelete = () => {
    confirmDelete();
  };

  if (!state.isDeleteConfirmOpen) return null;

  return (
    <div className="modal-overlay delete-overlay" onClick={handleOverlayClick}>
      <div className="delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
        {/* Warning icon */}
        <div className="delete-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Warning message */}
        <h3 id="delete-title">Delete Post?</h3>
        <p className="delete-message">
          Are you sure you want to delete this post? This action cannot be undone.
        </p>

        {/* Action buttons */}
        <div className="delete-actions">
          <button 
            className="btn-cancel"
            onClick={closeDeleteConfirm}
          >
            Cancel
          </button>
          <button 
            className="btn-delete"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
