/**
 * =============================================================================
 * TYPE DEFINITIONS FOR COMMUNITY DISCUSSION FORUM
 * =============================================================================
 * 
 * This file contains all TypeScript interfaces and types used throughout the
 * application. Centralizing types ensures consistency and makes the codebase
 * easier to maintain.
 * 
 * Design Decisions:
 * - All IDs are strings to allow for UUID generation
 * - Timestamps are stored as numbers (Unix timestamps) for easy sorting
 * - Vote status uses union types for type safety
 * - Comments support nesting through parentId reference
 */

/**
 * Represents a community/sub-forum where posts are categorized
 * Similar to subreddits on Reddit
 */
export interface Community {
  id: string;
  name: string;           // Display name (e.g., "Technology")
  slug: string;           // URL-friendly name (e.g., "technology")
  description: string;    // Brief description of the community
  memberCount: number;    // Number of members
  icon: string;           // Emoji icon for visual identification
}

/**
 * Represents a tag that can be attached to posts
 * Used for additional categorization and filtering
 */
export interface Tag {
  id: string;
  name: string;
  color: string;          // Hex color for visual distinction
}

/**
 * Represents the current user's vote status on a post or comment
 * - 'up': User has upvoted
 * - 'down': User has downvoted
 * - null: User hasn't voted
 */
export type VoteStatus = 'up' | 'down' | null;

/**
 * Represents a single post in the forum
 * Core entity of the application
 */
export interface Post {
  id: string;
  title: string;
  content: string;
  communityId: string;    // Reference to the community this post belongs to
  authorId: string;       // Reference to the author user
  authorName: string;     // Denormalized for display efficiency
  tags: string[];         // Array of tag IDs
  score: number;          // Net vote score (upvotes - downvotes)
  commentCount: number;   // Number of comments for quick display
  createdAt: number;      // Unix timestamp
  updatedAt: number;      // Unix timestamp, for edited indicator
  userVote: VoteStatus;   // Current user's vote on this post
}

/**
 * Represents a comment on a post
 * Supports nested/threaded discussions through parentId
 */
export interface Comment {
  id: string;
  postId: string;         // Reference to parent post
  parentId: string | null;// Reference to parent comment (null if top-level)
  authorId: string;
  authorName: string;
  content: string;
  score: number;
  createdAt: number;
  updatedAt: number;
  userVote: VoteStatus;
  replies?: Comment[];    // Nested replies (populated when rendering)
}

/**
 * Represents the currently logged-in user
 * Simplified user model for demo purposes
 */
export interface User {
  id: string;
  username: string;
  karma: number;          // Accumulated reputation score
  createdAt: number;
}

/**
 * Data required to create a new post
 * Subset of Post properties that user provides
 */
export interface CreatePostData {
  title: string;
  content: string;
  communityId: string;
  tags: string[];
}

/**
 * Data required to update an existing post
 * Only content and tags can be modified
 */
export interface UpdatePostData {
  title: string;
  content: string;
  tags: string[];
}

/**
 * Sorting options for post list
 * - hot: Combination of score and recency
 * - new: Most recent first
 * - top: Highest score first
 */
export type SortOption = 'hot' | 'new' | 'top';

/**
 * Filter criteria for post list
 */
export interface PostFilter {
  communityId?: string;   // Filter by specific community
  tagId?: string;         // Filter by specific tag
  sortBy: SortOption;     // Current sort order
}

/**
 * Represents the global application state
 * Used for context/state management
 */
export interface AppState {
  posts: Post[];
  communities: Community[];
  tags: Tag[];
  currentUser: User;
  selectedPost: Post | null;
  filters: PostFilter;
  isCreateModalOpen: boolean;
  isEditModalOpen: boolean;
  editingPost: Post | null;
}
