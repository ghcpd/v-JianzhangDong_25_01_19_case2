/**
 * Type Definitions for Community Discussion Forum
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * It defines the data structures for posts, comments, users, and various UI states.
 */

/**
 * Represents a user in the forum
 */
export interface User {
  id: string;
  username: string;
  avatar?: string;
}

/**
 * Represents a community/sub-forum where posts can be created
 */
export interface Community {
  id: string;
  name: string;
  description: string;
  memberCount: number;
}

/**
 * Represents a post in the forum with all its metadata
 */
export interface Post {
  id: string;
  title: string;
  content: string;
  author: User;
  community: Community;
  tags: string[];
  upvotes: number;
  downvotes: number;
  commentCount: number;
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Represents a nested comment on a post
 * Comments can have replies, creating a tree structure
 */
export interface Comment {
  id: string;
  postId: string;
  content: string;
  author: User;
  upvotes: number;
  downvotes: number;
  createdAt: Date;
  parentId?: string; // For nested replies
  replies?: Comment[];
}

/**
 * Available sorting options for the post feed
 */
export type SortOption = 'hot' | 'new' | 'top';

/**
 * User's vote status on a post or comment
 */
export type VoteStatus = 'upvote' | 'downvote' | null;

/**
 * Filter options for the post list
 */
export interface FilterOptions {
  community?: string;
  tag?: string;
  sortBy: SortOption;
}
