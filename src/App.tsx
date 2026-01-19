/**
 * Main Application Component
 * 
 * Root component that manages all application state and orchestrates interactions
 * between child components.
 * 
 * State Management:
 * - Posts, comments, communities
 * - User votes on posts and comments
 * - UI state (active views, filters, sort options)
 * 
 * Features Implemented:
 * 1. Create Post - Modal form for new posts
 * 2. Edit & Delete Posts - Owner can modify their posts
 * 3. Post List & Sorting - Feed with Hot/New/Top sorting and filters
 * 4. Voting System - Upvote/downvote with real-time updates
 * 5. Discussion & Comments - Full post view with nested comments
 */

import React, { useState } from 'react';
import Header from './components/Header';
import PostList from './components/PostList';
import CreatePost from './components/CreatePost';
import PostDetail from './components/PostDetail';
import {
  Post,
  Comment,
  Community,
  User,
  SortOption,
  VoteStatus,
} from './types';
import './App.css';

function App() {
  // Current user (simulated authentication)
  const currentUser: User = {
    id: 'user-1',
    username: 'DemoUser',
  };

  // Communities data
  const [communities] = useState<Community[]>([
    {
      id: 'tech',
      name: 'Technology',
      description: 'Discuss the latest in tech',
      memberCount: 50000,
    },
    {
      id: 'gaming',
      name: 'Gaming',
      description: 'Gaming news and discussions',
      memberCount: 75000,
    },
    {
      id: 'science',
      name: 'Science',
      description: 'Scientific discoveries and research',
      memberCount: 40000,
    },
    {
      id: 'programming',
      name: 'Programming',
      description: 'Code, algorithms, and software development',
      memberCount: 60000,
    },
  ]);

  // Sample initial posts
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 'post-1',
      title: 'Welcome to the Community Discussion Forum!',
      content: 'This is a sample post demonstrating the forum features. You can create posts, vote, comment, and engage with the community. Try creating your own post using the "Create Post" button!',
      author: { id: 'admin', username: 'ForumAdmin' },
      community: communities[0],
      tags: ['announcement', 'welcome'],
      upvotes: 45,
      downvotes: 3,
      commentCount: 5,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: 'post-2',
      title: 'What are your favorite React hooks?',
      content: 'I\'ve been using React hooks extensively and I\'m curious what the community thinks. useState and useEffect are classics, but I\'m really enjoying useMemo and useCallback for performance optimization. What about you?',
      author: { id: 'user-2', username: 'ReactDev' },
      community: communities[3],
      tags: ['react', 'javascript', 'hooks'],
      upvotes: 28,
      downvotes: 2,
      commentCount: 12,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    },
    {
      id: 'post-3',
      title: 'Just finished my first indie game!',
      content: 'After 2 years of development, I finally released my indie game on Steam! It\'s a puzzle platformer with unique mechanics. The journey was challenging but incredibly rewarding. AMA!',
      author: { id: 'user-3', username: 'IndieGameDev' },
      community: communities[1],
      tags: ['indie', 'gamedev', 'milestone'],
      upvotes: 156,
      downvotes: 5,
      commentCount: 34,
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    },
  ]);

  // Comments data
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 'comment-1',
      postId: 'post-1',
      content: 'Great forum! Love the clean interface.',
      author: { id: 'user-4', username: 'UIEnthusiast' },
      upvotes: 12,
      downvotes: 0,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
      id: 'comment-2',
      postId: 'post-1',
      content: 'Thanks for building this! Looking forward to contributing.',
      author: { id: 'user-5', username: 'CommunityMember' },
      upvotes: 8,
      downvotes: 1,
      createdAt: new Date(Date.now() - 90 * 60 * 1000),
      parentId: 'comment-1',
    },
  ]);

  // UI State
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('hot');
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // User votes (simulated local storage)
  const [userPostVotes, setUserPostVotes] = useState<Map<string, VoteStatus>>(new Map());
  const [userCommentVotes, setUserCommentVotes] = useState<Map<string, VoteStatus>>(new Map());

  // Generate unique ID
  const generateId = () => `id-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Create new post
  const handleCreatePost = (postData: Omit<Post, 'id' | 'upvotes' | 'downvotes' | 'commentCount' | 'createdAt'>) => {
    const newPost: Post = {
      ...postData,
      id: generateId(),
      upvotes: 0,
      downvotes: 0,
      commentCount: 0,
      createdAt: new Date(),
    };
    setPosts([newPost, ...posts]);
    setShowCreatePost(false);
  };

  // Edit post
  const handleEditPost = (post: Post) => {
    setEditingPost(post);
    setShowCreatePost(true);
  };

  // Update existing post
  const handleUpdatePost = (postData: Omit<Post, 'id' | 'upvotes' | 'downvotes' | 'commentCount' | 'createdAt'>) => {
    if (editingPost) {
      setPosts(posts.map(p =>
        p.id === editingPost.id
          ? { ...p, ...postData, updatedAt: new Date() }
          : p
      ));
      setEditingPost(null);
      setShowCreatePost(false);
    }
  };

  // Delete post
  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter(p => p.id !== postId));
    setComments(comments.filter(c => c.postId !== postId));
    if (selectedPost?.id === postId) {
      setSelectedPost(null);
    }
  };

  // Vote on post
  const handlePostVote = (postId: string, voteType: 'upvote' | 'downvote') => {
    const currentVote = userPostVotes.get(postId);
    let newVote: VoteStatus = voteType;

    // Toggle vote if clicking the same button
    if (currentVote === voteType) {
      newVote = null;
    }

    // Update user vote map
    const newVotes = new Map(userPostVotes);
    if (newVote === null) {
      newVotes.delete(postId);
    } else {
      newVotes.set(postId, newVote);
    }
    setUserPostVotes(newVotes);

    // Update post vote counts
    setPosts(posts.map(post => {
      if (post.id === postId) {
        let upvotes = post.upvotes;
        let downvotes = post.downvotes;

        // Remove previous vote
        if (currentVote === 'upvote') upvotes--;
        if (currentVote === 'downvote') downvotes--;

        // Add new vote
        if (newVote === 'upvote') upvotes++;
        if (newVote === 'downvote') downvotes++;

        return { ...post, upvotes, downvotes };
      }
      return post;
    }));

    // Update selected post if viewing details
    if (selectedPost?.id === postId) {
      setSelectedPost(posts.find(p => p.id === postId) || null);
    }
  };

  // Vote on comment
  const handleCommentVote = (commentId: string, voteType: 'upvote' | 'downvote') => {
    const currentVote = userCommentVotes.get(commentId);
    let newVote: VoteStatus = voteType;

    if (currentVote === voteType) {
      newVote = null;
    }

    const newVotes = new Map(userCommentVotes);
    if (newVote === null) {
      newVotes.delete(commentId);
    } else {
      newVotes.set(commentId, newVote);
    }
    setUserCommentVotes(newVotes);

    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        let upvotes = comment.upvotes;
        let downvotes = comment.downvotes;

        if (currentVote === 'upvote') upvotes--;
        if (currentVote === 'downvote') downvotes--;

        if (newVote === 'upvote') upvotes++;
        if (newVote === 'downvote') downvotes++;

        return { ...comment, upvotes, downvotes };
      }
      return comment;
    }));
  };

  // Add comment to post
  const handleAddComment = (postId: string, content: string) => {
    const newComment: Comment = {
      id: generateId(),
      postId,
      content,
      author: currentUser,
      upvotes: 0,
      downvotes: 0,
      createdAt: new Date(),
    };
    setComments([...comments, newComment]);

    // Update post comment count
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, commentCount: post.commentCount + 1 }
        : post
    ));
  };

  // Reply to comment
  const handleReply = (parentId: string, content: string) => {
    const parentComment = comments.find(c => c.id === parentId);
    if (!parentComment) return;

    const newComment: Comment = {
      id: generateId(),
      postId: parentComment.postId,
      content,
      author: currentUser,
      upvotes: 0,
      downvotes: 0,
      createdAt: new Date(),
      parentId,
    };
    setComments([...comments, newComment]);

    // Update post comment count
    setPosts(posts.map(post =>
      post.id === parentComment.postId
        ? { ...post, commentCount: post.commentCount + 1 }
        : post
    ));
  };

  // Build nested comment structure
  const buildCommentTree = (postId: string): Comment[] => {
    const postComments = comments.filter(c => c.postId === postId);
    const commentMap = new Map<string, Comment>();

    // Create a map of all comments
    postComments.forEach(comment => {
      commentMap.set(comment.id, { ...comment, replies: [] });
    });

    // Build tree structure
    const rootComments: Comment[] = [];
    commentMap.forEach(comment => {
      if (comment.parentId) {
        const parent = commentMap.get(comment.parentId);
        if (parent) {
          if (!parent.replies) parent.replies = [];
          parent.replies.push(comment);
        }
      } else {
        rootComments.push(comment);
      }
    });

    return rootComments;
  };

  // Sort and filter posts
  const getFilteredAndSortedPosts = (): Post[] => {
    let filtered = [...posts];

    // Apply community filter
    if (selectedCommunity) {
      filtered = filtered.filter(p => p.community.id === selectedCommunity);
    }

    // Apply tag filter
    if (selectedTag) {
      filtered = filtered.filter(p => p.tags.includes(selectedTag));
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'new':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'top':
          return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes);
        case 'hot':
        default:
          // Hot algorithm: considers both score and recency
          const scoreA = a.upvotes - a.downvotes;
          const scoreB = b.upvotes - b.downvotes;
          const ageA = (Date.now() - a.createdAt.getTime()) / (1000 * 60 * 60);
          const ageB = (Date.now() - b.createdAt.getTime()) / (1000 * 60 * 60);
          const hotA = scoreA / Math.pow(ageA + 2, 1.5);
          const hotB = scoreB / Math.pow(ageB + 2, 1.5);
          return hotB - hotA;
      }
    });

    return filtered;
  };

  return (
    <div className="app">
      {/* Header */}
      <Header onCreatePostClick={() => setShowCreatePost(true)} />

      {/* Main Content */}
      <main className="main-content">
        <PostList
          posts={getFilteredAndSortedPosts()}
          communities={communities}
          currentUserId={currentUser.id}
          sortBy={sortBy}
          selectedCommunity={selectedCommunity}
          selectedTag={selectedTag}
          userVotes={userPostVotes}
          onSortChange={setSortBy}
          onCommunityFilter={setSelectedCommunity}
          onTagFilter={setSelectedTag}
          onVote={handlePostVote}
          onEdit={handleEditPost}
          onDelete={handleDeletePost}
          onPostClick={setSelectedPost}
        />
      </main>

      {/* Create/Edit Post Modal */}
      {showCreatePost && (
        <CreatePost
          onClose={() => {
            setShowCreatePost(false);
            setEditingPost(null);
          }}
          onSubmit={editingPost ? handleUpdatePost : handleCreatePost}
          communities={communities}
          currentUser={currentUser}
        />
      )}

      {/* Post Detail View */}
      {selectedPost && (
        <PostDetail
          post={selectedPost}
          comments={buildCommentTree(selectedPost.id)}
          currentUser={currentUser}
          userPostVote={userPostVotes.get(selectedPost.id) || null}
          userCommentVotes={userCommentVotes}
          onClose={() => setSelectedPost(null)}
          onPostVote={handlePostVote}
          onCommentVote={handleCommentVote}
          onAddComment={handleAddComment}
          onReply={handleReply}
        />
      )}
    </div>
  );
}

export default App;
