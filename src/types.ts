export type SortMode = 'hot' | 'new' | 'top';

export interface Post {
  id: string;
  title: string;
  content: string;
  community: string;
  tags: string[];
  score: number;
  createdAt: number;
  comments: CommentNode[];
}

export interface CommentNode {
  id: string;
  author: string;
  content: string;
  createdAt: number;
  children?: CommentNode[];
}
