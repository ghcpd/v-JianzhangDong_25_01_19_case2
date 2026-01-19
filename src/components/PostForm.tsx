import React, { useEffect, useMemo, useState } from 'react';
import { communities, tagPalette } from '../data';
import { Post } from '../types';

type FormState = Pick<Post, 'title' | 'content' | 'community' | 'tags'>;

interface PostFormProps {
  mode: 'create' | 'edit';
  initial?: Post;
  onSubmit: (payload: FormState) => void;
  onCancelEdit?: () => void;
}

const defaultState: FormState = {
  title: '',
  content: '',
  community: communities[0],
  tags: []
};

export const PostForm: React.FC<PostFormProps> = ({ mode, initial, onSubmit, onCancelEdit }) => {
  const [form, setForm] = useState<FormState>(initial ?? defaultState);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title,
        content: initial.content,
        community: initial.community,
        tags: initial.tags
      });
    } else {
      setForm(defaultState);
    }
  }, [initial]);

  const canSubmit = useMemo(() => form.title.trim().length > 0 && form.content.trim().length > 0, [form]);

  const toggleTag = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit(form);
    if (mode === 'create') setForm(defaultState);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <div className="label">Title</div>
        <input
          className="input"
          placeholder="What do you want to share?"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
        />
      </div>
      <div>
        <div className="label">Content</div>
        <textarea
          className="textarea"
          placeholder="Keep it concise but clear—what should people discuss?"
          value={form.content}
          onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
          required
        />
      </div>
      <div>
        <div className="label">Community</div>
        <select
          className="select"
          value={form.community}
          onChange={(e) => setForm((f) => ({ ...f, community: e.target.value }))}
        >
          {communities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <div className="label">Tags (optional)</div>
        <div className="chip-row">
          {tagPalette.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`chip ${form.tags.includes(tag) ? 'active' : ''}`}
              onClick={() => toggleTag(tag)}
              aria-pressed={form.tags.includes(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        {mode === 'edit' && (
          <button type="button" className="button ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
        <button className="button primary" type="submit" disabled={!canSubmit}>
          {mode === 'create' ? 'Create Post' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};
