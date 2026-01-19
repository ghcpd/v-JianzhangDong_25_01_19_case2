# Community Discussion Forum (React + TypeScript)

A lightweight Reddit-like forum UI where users browse communities, create posts, vote, and dive into threaded discussions. Designed with a clean, content-first layout using a light gray canvas and subtle accents.

## Real-world use case
A community platform for topic-based discussions. Users can:
- Browse communities and tags to find relevant topics.
- Create, edit, and delete posts they own.
- Vote on content to surface the best ideas.
- Open posts to read details and nested comments, replying inline.

## Feature checklist
1) **Create a Post** — Form captures title, content, community, and optional tags. On submit, the new post appears at the top and auto-opens.
2) **Edit & Delete Posts** — Inline edit mode pre-fills the form; delete asks for confirmation to avoid accidental destructive actions.
3) **Post List & Sorting** — Feed supports Hot (decay-based), New, and Top sorting, with community and tag filters.
4) **Voting System** — Upvote/downvote with immediate score reflection; vote state is remembered per post locally.
5) **Discussion & Comment View** — Expands a post to show full content and nested comments; reply UI supports parent and child replies.

## Design notes
- **Spacing & rhythm**: 20–24px gutters for panels and feed rows to keep dense content breathable.
- **Typography**: Space Grotesk for readable, modern feel; 18px titles, 14–16px body for scannability.
- **Color**: Light gray background (#f5f6f8) with blue accents for links and votes; soft borders to separate cards without heavy chrome.
- **Layout**: Two-column grid (feed + utility sidebar) with sticky header and responsive collapse under 960px.
- **Interactions**: Ghost buttons for secondary actions, pill chips for filters, tactile vote column with immediate feedback.

## Getting started (Windows, one click)
- Double-click **start.bat** (or run it from PowerShell/CMD). It will:
  - Install npm dependencies if missing.
  - Start Vite dev server on `http://localhost:5173`.
  - Open your default browser to the app.

Alternatively:
```bash
npm install
npm run dev
```
Then open the printed URL (default: http://localhost:5173).

## Project structure
- `src/App.tsx` — Page shell, feed, filters, voting, discussion handling.
- `src/components/PostForm.tsx` — Create/edit form with tag chips and community selector.
- `src/components/PostCard.tsx` — Feed card with voting, actions, and summary vs. expanded view.
- `src/components/CommentThread.tsx` — Nested comment rendering with inline reply controls.
- `src/data.ts` — Seed communities, tags, and starter posts.
- `src/styles.css` — Layout, spacing, color tokens, and component styles.

## Notes
- State is fully in-browser (no backend). This keeps the demo portable while illustrating the UX flows end-to-end.
- Sorting “Hot” applies a simple decay so fresher posts compete with high-score items.
- Comments are nested; replies attach to the selected comment or root.

## Requirements
- Node.js 18+ and npm available on PATH.
- Windows for `start.bat`; on other OS, use the npm commands above.
