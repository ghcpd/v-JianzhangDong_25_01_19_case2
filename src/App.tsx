import React, { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { initialPosts, communities, tagPalette } from './data';
import { CommentThread } from './components/CommentThread';
import { PostForm } from './components/PostForm';
import { PostCard } from './components/PostCard';
import { Post, SortMode } from './types';

// Simulated cache to make mutations feel realistic without a backend
const queryKeys = {
  posts: ['posts']
};

const usePosts = () => {
  const client = useQueryClient();
  const [localPosts, setLocalPosts] = useState<Post[]>(initialPosts);
  client.setQueryData(queryKeys.posts, localPosts);
  return [localPosts, setLocalPosts] as const;
};

const hotScore = (post: Post) => {
  const ageHours = (Date.now() - post.createdAt) / (1000 * 60 * 60);
  return post.score - ageHours * 1.2; // gentle decay keeps fresh items near the top
};

const sortByMode = (posts: Post[], mode: SortMode) => {
  if (mode === 'new') return [...posts].sort((a, b) => b.createdAt - a.createdAt);
  if (mode === 'top') return [...posts].sort((a, b) => b.score - a.score);
  return [...posts].sort((a, b) => hotScore(b) - hotScore(a));
};

const App: React.FC = () => {
  const [posts, setPosts] = usePosts();
  const [sort, setSort] = useState<SortMode>('hot');
  const [communityFilter, setCommunityFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [voteMap, setVoteMap] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    let list = [...posts];
    if (communityFilter !== 'all') list = list.filter((p) => p.community === communityFilter);
    if (tagFilter !== 'all') list = list.filter((p) => p.tags.includes(tagFilter));
    return sortByMode(list, sort);
  }, [posts, sort, communityFilter, tagFilter]);

  const createPost = (payload: Pick<Post, 'title' | 'content' | 'community' | 'tags'>) => {
    const newPost: Post = {
      id: `p-${Date.now()}`,
      title: payload.title.trim(),
      content: payload.content.trim(),
      community: payload.community,
      tags: payload.tags,
      score: 0,
      createdAt: Date.now(),
      comments: []
    };
    setPosts((prev) => [newPost, ...prev]);
    setActivePostId(newPost.id);
  };

  const updatePost = (id: string, payload: Pick<Post, 'title' | 'content' | 'community' | 'tags'>) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...payload } : p)));
    setEditingPostId(null);
  };

  const deletePost = (id: string) => {
    const confirmed = window.confirm('Delete this post? This action cannot be undone.');
    if (!confirmed) return;
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setActivePostId((current) => (current === id ? null : current));
  };

  const changeVote = (id: string, nextVote: number) => {
    setVoteMap((prev) => ({ ...prev, [id]: nextVote }));
  };

  const addComment = (postId: string, parentId: string | null, content: string) => {
    const append = (nodes: Post['comments']): Post['comments'] =>
      nodes.map((node) => {
        if (node.id === parentId) {
          const children = node.children ? [...node.children] : [];
          children.push({
            id: `c-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
            author: 'you',
            content,
            createdAt: Date.now()
          });
          return { ...node, children };
        }
        return node.children ? { ...node, children: append(node.children) } : node;
      });

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        if (!parentId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              {
                id: `c-${Date.now()}`,
                author: 'you',
                content,
                createdAt: Date.now(),
                children: []
              }
            ]
          };
        }
        return { ...post, comments: append(post.comments) };
      })
    );
  };

  const activePost = posts.find((p) => p.id === activePostId) ?? null;
  const editingPost = posts.find((p) => p.id === editingPostId) ?? null;

  return (
    <div className="app-shell">
      <header className="header">
        <div className="header-title">
          Community Forum
          <span className="header-pill">Reddit-like UI</span>
        </div>
        <div className="header-actions">
          <div className="label" style={{ marginRight: 6 }}>
            Sort
          </div>
          <div className="sort-tabs">
            {(
              [
                { key: 'hot', label: 'Hot' },
                { key: 'new', label: 'New' },
                { key: 'top', label: 'Top' }
              ] as const
            ).map((item) => (
              <div
                key={item.key}
                className={`sort-tab ${sort === item.key ? 'active' : ''}`}
                onClick={() => setSort(item.key)}
                role="button"
                aria-pressed={sort === item.key}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="page">
        <section className="panel" style={{ overflow: 'hidden' }}>
          <h2 className="panel-title">{editingPost ? 'Edit your post' : 'Create a post'}</h2>
          <PostForm
            mode={editingPost ? 'edit' : 'create'}
            initial={editingPost ?? undefined}
            onSubmit={(payload) => {
              if (editingPost) updatePost(editingPost.id, payload);
              else createPost(payload);
            }}
            onCancelEdit={() => setEditingPostId(null)}
          />
        </section>

        <aside className="sidebar">
          <div className="panel sidebar-block">
            <div className="label">Filter by community</div>
            <select
              className="select"
              value={communityFilter}
              onChange={(e) => setCommunityFilter(e.target.value)}
            >
              <option value="all">All communities</option>
              {communities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="label" style={{ marginTop: 12 }}>
              Filter by tag
            </div>
            <div className="chip-row">
              <button
                type="button"
                className={`chip ${tagFilter === 'all' ? 'active' : ''}`}
                onClick={() => setTagFilter('all')}
              >
                All
              </button>
              {tagPalette.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`chip ${tagFilter === tag ? 'active' : ''}`}
                  onClick={() => setTagFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="panel sidebar-block">
            <div className="label">Trending communities</div>
            <ul className="sidebar-list">
              {communities.map((c) => (
                <li key={c} className="sidebar-item">
                  <span>{c}</span>
                  <span style={{ color: '#6b7280', fontSize: 12 }}>live</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      <section className="panel" style={{ margin: '0 24px 24px', paddingBottom: 6 }}>
        <div className="feed-header">
          <h2 className="panel-title" style={{ padding: 0, margin: 0 }}>
            Feed
          </h2>
          <span className="label">Showing {filtered.length} posts</span>
        </div>
        {filtered.length === 0 && <div className="empty">No posts found with current filters.</div>}
        {filtered.map((post) => (
          <div key={post.id}>
            <PostCard
              post={post}
              voteState={voteMap[post.id] ?? 0}
              onVote={(next) => changeVote(post.id, next)}
              onView={() => setActivePostId((current) => (current === post.id ? null : post.id))}
              onEdit={() => setEditingPostId(post.id)}
              onDelete={() => deletePost(post.id)}
              expanded={activePostId === post.id}
            />
            {activePostId === post.id && (
              <div style={{ padding: '0 18px 18px 82px' }}>
                <div className="label" style={{ marginBottom: 6 }}>
                  Discussion
                </div>
                <CommentThread
                  comments={post.comments}
                  onReply={(parentId, text) => addComment(post.id, parentId, text)}
                />
              </div>
            )}
          </div>
        ))}
      </section>

      <footer className="footer">Crafted for demo purposes. Vote, filter, and edit inline.</footer>
    </div>
  );
};

export default App;
