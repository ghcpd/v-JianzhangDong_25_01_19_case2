/**
 * =============================================================================
 * MAIN APP COMPONENT
 * =============================================================================
 * 
 * Root component that assembles the entire forum application.
 * 
 * Layout Structure:
 * - Fixed header at top (56px height)
 * - Three-column layout below header:
 *   - Left sidebar: Navigation (280px)
 *   - Center: Main content (flexible)
 *   - Right: Additional space for future features
 * 
 * Design Decisions:
 * - Context provider wraps entire app for global state
 * - Conditional rendering switches between feed and post detail views
 * - Modals rendered at app level for proper stacking context
 */

import React from 'react';
import { ForumProvider, useForum } from './context/ForumContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import CreatePostModal from './components/CreatePostModal';
import EditPostModal from './components/EditPostModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import './App.css';

/**
 * Main content area that switches between feed and detail views
 */
const MainContent: React.FC = () => {
  const { state } = useForum();

  return (
    <main className="main-content">
      {state.selectedPost ? (
        <PostDetail />
      ) : (
        <PostList />
      )}
    </main>
  );
};

/**
 * App Layout Component
 * Renders the full application structure
 */
const AppLayout: React.FC = () => {
  return (
    <div className="app">
      {/* Fixed header */}
      <Header />
      
      {/* Main layout container */}
      <div className="app-layout">
        {/* Left sidebar */}
        <Sidebar />
        
        {/* Center content area */}
        <MainContent />
      </div>

      {/* Modal overlays - rendered at app level */}
      <CreatePostModal />
      <EditPostModal />
      <DeleteConfirmModal />
    </div>
  );
};

/**
 * Root App Component
 * Wraps everything in the context provider
 */
const App: React.FC = () => {
  return (
    <ForumProvider>
      <AppLayout />
    </ForumProvider>
  );
};

export default App;
