/**
 * =============================================================================
 * FORUM CONTEXT - GLOBAL STATE MANAGEMENT
 * =============================================================================
 * 
 * This context provides global state management for the forum application.
 * Uses React's Context API with useReducer for predictable state updates.
 * 
 * State Management Decisions:
 * - Centralized state for posts, comments, filters, and UI state
 * - Actions are typed for better developer experience
 * - Immutable updates ensure React can detect changes efficiently
 * - Mock data is initialized on first load
 */

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { 
  Post, 
  Comment, 
  Community, 
  Tag, 
  User, 
  PostFilter, 
  SortOption,
  CreatePostData,
  UpdatePostData,
  VoteStatus
} from '../types';
import { 
  mockPosts, 
  mockComments, 
  mockCommunities, 
  mockTags, 
  mockCurrentUser,
  generateId 
} from '../data/mockData';

/**
 * Application state interface
 */
interface ForumState {
  posts: Post[];
  comments: Comment[];
  communities: Community[];
  tags: Tag[];
  currentUser: User;
  selectedPost: Post | null;
  filters: PostFilter;
  isCreateModalOpen: boolean;
  isEditModalOpen: boolean;
  editingPost: Post | null;
  isDeleteConfirmOpen: boolean;
  deletingPostId: string | null;
}

/**
 * Action types for state updates
 * Union type ensures type safety in reducer
 */
type ForumAction =
  | { type: 'SET_POSTS'; payload: Post[] }
  | { type: 'ADD_POST'; payload: Post }
  | { type: 'UPDATE_POST'; payload: { id: string; data: UpdatePostData } }
  | { type: 'DELETE_POST'; payload: string }
  | { type: 'VOTE_POST'; payload: { postId: string; vote: VoteStatus } }
  | { type: 'SELECT_POST'; payload: Post | null }
  | { type: 'SET_FILTER_SORT'; payload: SortOption }
  | { type: 'SET_FILTER_COMMUNITY'; payload: string | undefined }
  | { type: 'SET_FILTER_TAG'; payload: string | undefined }
  | { type: 'OPEN_CREATE_MODAL' }
  | { type: 'CLOSE_CREATE_MODAL' }
  | { type: 'OPEN_EDIT_MODAL'; payload: Post }
  | { type: 'CLOSE_EDIT_MODAL' }
  | { type: 'OPEN_DELETE_CONFIRM'; payload: string }
  | { type: 'CLOSE_DELETE_CONFIRM' }
  | { type: 'ADD_COMMENT'; payload: Comment }
  | { type: 'VOTE_COMMENT'; payload: { commentId: string; vote: VoteStatus } };

/**
 * Initial state with mock data
 */
const initialState: ForumState = {
  posts: mockPosts,
  comments: mockComments,
  communities: mockCommunities,
  tags: mockTags,
  currentUser: mockCurrentUser,
  selectedPost: null,
  filters: {
    sortBy: 'hot',
    communityId: undefined,
    tagId: undefined
  },
  isCreateModalOpen: false,
  isEditModalOpen: false,
  editingPost: null,
  isDeleteConfirmOpen: false,
  deletingPostId: null
};

/**
 * Reducer function for state updates
 * All state mutations happen here for predictability
 */
function forumReducer(state: ForumState, action: ForumAction): ForumState {
  switch (action.type) {
    case 'SET_POSTS':
      return { ...state, posts: action.payload };

    case 'ADD_POST':
      return { 
        ...state, 
        posts: [action.payload, ...state.posts],
        isCreateModalOpen: false 
      };

    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload.id
            ? { 
                ...post, 
                ...action.payload.data, 
                updatedAt: Date.now() 
              }
            : post
        ),
        // Also update selected post if it's the one being edited
        selectedPost: state.selectedPost?.id === action.payload.id
          ? { ...state.selectedPost, ...action.payload.data, updatedAt: Date.now() }
          : state.selectedPost,
        isEditModalOpen: false,
        editingPost: null
      };

    case 'DELETE_POST':
      return {
        ...state,
        posts: state.posts.filter(post => post.id !== action.payload),
        selectedPost: state.selectedPost?.id === action.payload ? null : state.selectedPost,
        isDeleteConfirmOpen: false,
        deletingPostId: null
      };

    case 'VOTE_POST': {
      const { postId, vote } = action.payload;
      return {
        ...state,
        posts: state.posts.map(post => {
          if (post.id !== postId) return post;
          
          // Calculate score change based on previous and new vote
          let scoreDelta = 0;
          if (post.userVote === 'up') scoreDelta -= 1;
          if (post.userVote === 'down') scoreDelta += 1;
          if (vote === 'up') scoreDelta += 1;
          if (vote === 'down') scoreDelta -= 1;

          return {
            ...post,
            score: post.score + scoreDelta,
            userVote: vote
          };
        }),
        // Update selected post if voting on it
        selectedPost: state.selectedPost?.id === postId
          ? (() => {
              const post = state.selectedPost!;
              let scoreDelta = 0;
              if (post.userVote === 'up') scoreDelta -= 1;
              if (post.userVote === 'down') scoreDelta += 1;
              if (vote === 'up') scoreDelta += 1;
              if (vote === 'down') scoreDelta -= 1;
              return { ...post, score: post.score + scoreDelta, userVote: vote };
            })()
          : state.selectedPost
      };
    }

    case 'SELECT_POST':
      return { ...state, selectedPost: action.payload };

    case 'SET_FILTER_SORT':
      return { 
        ...state, 
        filters: { ...state.filters, sortBy: action.payload } 
      };

    case 'SET_FILTER_COMMUNITY':
      return { 
        ...state, 
        filters: { ...state.filters, communityId: action.payload } 
      };

    case 'SET_FILTER_TAG':
      return { 
        ...state, 
        filters: { ...state.filters, tagId: action.payload } 
      };

    case 'OPEN_CREATE_MODAL':
      return { ...state, isCreateModalOpen: true };

    case 'CLOSE_CREATE_MODAL':
      return { ...state, isCreateModalOpen: false };

    case 'OPEN_EDIT_MODAL':
      return { 
        ...state, 
        isEditModalOpen: true, 
        editingPost: action.payload 
      };

    case 'CLOSE_EDIT_MODAL':
      return { 
        ...state, 
        isEditModalOpen: false, 
        editingPost: null 
      };

    case 'OPEN_DELETE_CONFIRM':
      return { 
        ...state, 
        isDeleteConfirmOpen: true, 
        deletingPostId: action.payload 
      };

    case 'CLOSE_DELETE_CONFIRM':
      return { 
        ...state, 
        isDeleteConfirmOpen: false, 
        deletingPostId: null 
      };

    case 'ADD_COMMENT': {
      const newComments = [...state.comments, action.payload];
      // Update comment count on the post
      const updatedPosts = state.posts.map(post =>
        post.id === action.payload.postId
          ? { ...post, commentCount: post.commentCount + 1 }
          : post
      );
      const updatedSelectedPost = state.selectedPost?.id === action.payload.postId
        ? { ...state.selectedPost, commentCount: state.selectedPost.commentCount + 1 }
        : state.selectedPost;
      
      return { 
        ...state, 
        comments: newComments, 
        posts: updatedPosts,
        selectedPost: updatedSelectedPost
      };
    }

    case 'VOTE_COMMENT': {
      const { commentId, vote } = action.payload;
      return {
        ...state,
        comments: state.comments.map(comment => {
          if (comment.id !== commentId) return comment;
          
          let scoreDelta = 0;
          if (comment.userVote === 'up') scoreDelta -= 1;
          if (comment.userVote === 'down') scoreDelta += 1;
          if (vote === 'up') scoreDelta += 1;
          if (vote === 'down') scoreDelta -= 1;

          return {
            ...comment,
            score: comment.score + scoreDelta,
            userVote: vote
          };
        })
      };
    }

    default:
      return state;
  }
}

/**
 * Context value interface
 * Includes state and action dispatch helpers
 */
interface ForumContextValue {
  state: ForumState;
  // Post actions
  createPost: (data: CreatePostData) => void;
  updatePost: (id: string, data: UpdatePostData) => void;
  deletePost: (id: string) => void;
  votePost: (postId: string, vote: VoteStatus) => void;
  selectPost: (post: Post | null) => void;
  // Filter actions
  setSortBy: (sort: SortOption) => void;
  setFilterCommunity: (communityId: string | undefined) => void;
  setFilterTag: (tagId: string | undefined) => void;
  // Modal actions
  openCreateModal: () => void;
  closeCreateModal: () => void;
  openEditModal: (post: Post) => void;
  closeEditModal: () => void;
  openDeleteConfirm: (postId: string) => void;
  closeDeleteConfirm: () => void;
  confirmDelete: () => void;
  // Comment actions
  addComment: (postId: string, content: string, parentId?: string) => void;
  voteComment: (commentId: string, vote: VoteStatus) => void;
  // Helpers
  getFilteredPosts: () => Post[];
  getPostComments: (postId: string) => Comment[];
  getCommunity: (id: string) => Community | undefined;
  getTag: (id: string) => Tag | undefined;
}

// Create context with undefined default (will be provided by Provider)
const ForumContext = createContext<ForumContextValue | undefined>(undefined);

/**
 * Forum Provider Component
 * Wraps the application and provides global state
 */
export function ForumProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(forumReducer, initialState);

  // Post actions
  const createPost = (data: CreatePostData) => {
    const newPost: Post = {
      id: generateId(),
      title: data.title,
      content: data.content,
      communityId: data.communityId,
      authorId: state.currentUser.id,
      authorName: state.currentUser.username,
      tags: data.tags,
      score: 1,
      commentCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      userVote: 'up' // Auto-upvote own post
    };
    dispatch({ type: 'ADD_POST', payload: newPost });
  };

  const updatePost = (id: string, data: UpdatePostData) => {
    dispatch({ type: 'UPDATE_POST', payload: { id, data } });
  };

  const deletePost = (id: string) => {
    dispatch({ type: 'DELETE_POST', payload: id });
  };

  const votePost = (postId: string, vote: VoteStatus) => {
    dispatch({ type: 'VOTE_POST', payload: { postId, vote } });
  };

  const selectPost = (post: Post | null) => {
    dispatch({ type: 'SELECT_POST', payload: post });
  };

  // Filter actions
  const setSortBy = (sort: SortOption) => {
    dispatch({ type: 'SET_FILTER_SORT', payload: sort });
  };

  const setFilterCommunity = (communityId: string | undefined) => {
    dispatch({ type: 'SET_FILTER_COMMUNITY', payload: communityId });
  };

  const setFilterTag = (tagId: string | undefined) => {
    dispatch({ type: 'SET_FILTER_TAG', payload: tagId });
  };

  // Modal actions
  const openCreateModal = () => dispatch({ type: 'OPEN_CREATE_MODAL' });
  const closeCreateModal = () => dispatch({ type: 'CLOSE_CREATE_MODAL' });
  const openEditModal = (post: Post) => dispatch({ type: 'OPEN_EDIT_MODAL', payload: post });
  const closeEditModal = () => dispatch({ type: 'CLOSE_EDIT_MODAL' });
  const openDeleteConfirm = (postId: string) => dispatch({ type: 'OPEN_DELETE_CONFIRM', payload: postId });
  const closeDeleteConfirm = () => dispatch({ type: 'CLOSE_DELETE_CONFIRM' });
  
  const confirmDelete = () => {
    if (state.deletingPostId) {
      deletePost(state.deletingPostId);
    }
  };

  // Comment actions
  const addComment = (postId: string, content: string, parentId?: string) => {
    const newComment: Comment = {
      id: generateId(),
      postId,
      parentId: parentId || null,
      authorId: state.currentUser.id,
      authorName: state.currentUser.username,
      content,
      score: 1,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      userVote: 'up'
    };
    dispatch({ type: 'ADD_COMMENT', payload: newComment });
  };

  const voteComment = (commentId: string, vote: VoteStatus) => {
    dispatch({ type: 'VOTE_COMMENT', payload: { commentId, vote } });
  };

  // Helper functions
  const getFilteredPosts = (): Post[] => {
    let filtered = [...state.posts];

    // Filter by community
    if (state.filters.communityId) {
      filtered = filtered.filter(post => post.communityId === state.filters.communityId);
    }

    // Filter by tag
    if (state.filters.tagId) {
      filtered = filtered.filter(post => post.tags.includes(state.filters.tagId!));
    }

    // Sort posts
    switch (state.filters.sortBy) {
      case 'new':
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'top':
        filtered.sort((a, b) => b.score - a.score);
        break;
      case 'hot':
      default:
        // Hot = score / time^1.5 (simplified algorithm)
        filtered.sort((a, b) => {
          const ageA = (Date.now() - a.createdAt) / (1000 * 60 * 60); // hours
          const ageB = (Date.now() - b.createdAt) / (1000 * 60 * 60);
          const hotA = a.score / Math.pow(ageA + 2, 1.5);
          const hotB = b.score / Math.pow(ageB + 2, 1.5);
          return hotB - hotA;
        });
        break;
    }

    return filtered;
  };

  const getPostComments = (postId: string): Comment[] => {
    return state.comments.filter(comment => comment.postId === postId);
  };

  const getCommunity = (id: string): Community | undefined => {
    return state.communities.find(c => c.id === id);
  };

  const getTag = (id: string): Tag | undefined => {
    return state.tags.find(t => t.id === id);
  };

  const value: ForumContextValue = {
    state,
    createPost,
    updatePost,
    deletePost,
    votePost,
    selectPost,
    setSortBy,
    setFilterCommunity,
    setFilterTag,
    openCreateModal,
    closeCreateModal,
    openEditModal,
    closeEditModal,
    openDeleteConfirm,
    closeDeleteConfirm,
    confirmDelete,
    addComment,
    voteComment,
    getFilteredPosts,
    getPostComments,
    getCommunity,
    getTag
  };

  return (
    <ForumContext.Provider value={value}>
      {children}
    </ForumContext.Provider>
  );
}

/**
 * Custom hook to access forum context
 * Throws error if used outside provider
 */
export function useForum(): ForumContextValue {
  const context = useContext(ForumContext);
  if (context === undefined) {
    throw new Error('useForum must be used within a ForumProvider');
  }
  return context;
}
