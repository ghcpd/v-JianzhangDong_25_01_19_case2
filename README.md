# Community Discussion Forum

A Reddit-like community discussion forum built with React.js and TypeScript. This application demonstrates a modern, responsive forum interface with features like post creation, voting, nested comments, and content filtering.

![Forum Preview](https://via.placeholder.com/800x400?text=Community+Forum+Preview)

## 📋 Project Overview

### Real-World Use Case

This application simulates a community discussion platform similar to Reddit, where users can:

- **Browse Communities**: Navigate through topic-based sub-forums (Technology, Gaming, Science, Movies, Books, Music)
- **Discover Content**: Find posts through sorting (Hot, New, Top) and filtering by community or tags
- **Engage with Content**: Vote on posts and comments, participate in discussions
- **Create Content**: Share thoughts through posts with optional categorization
- **Discuss Topics**: Reply to posts with threaded comments for organized conversations

### Target Users

- Community members who want to share and discuss topics
- Content creators looking to engage audiences
- Users seeking information or entertainment in specific interest areas

---

## ✨ Features

### 1. Create a Post

Users can create new posts with:

- **Title**: Descriptive headline (max 300 characters)
- **Content**: Full text body for detailed discussion
- **Community Selection**: Choose which sub-forum to post in
- **Tags**: Optional categorization (Discussion, Question, News, Review, Tutorial, AMA)

**Implementation**: Modal dialog with form validation, accessible keyboard navigation, and instant feedback. New posts appear at the top of the feed with auto-upvote from the author.

### 2. Edit & Delete Posts

Authors can manage their own posts:

- **Edit**: Modify title, content, and tags (community cannot be changed)
- **Delete**: Remove posts with confirmation dialog
- **Edit Indicator**: Posts show "(edited)" timestamp after modification

**Implementation**: Conditional rendering of edit/delete buttons based on author ID. Delete confirmation modal prevents accidental data loss.

### 3. Post List & Sorting

Browse posts with multiple views:

- **Hot**: Score-weighted by recency (default)
- **New**: Most recently posted first
- **Top**: Highest score first
- **Community Filter**: View posts from specific sub-forums
- **Tag Filter**: Find posts with specific tags

**Implementation**: Sorting algorithm in context, filter state persisted during navigation, post count indicator, empty state handling.

### 4. Voting System

Real-time voting mechanics:

- **Upvote**: Increase post/comment score (+1)
- **Downvote**: Decrease post/comment score (-1)
- **Toggle**: Click same vote again to remove
- **Visual Feedback**: Color-coded states (orange=upvoted, blue=downvoted)

**Implementation**: Optimistic UI updates, score calculation handling edge cases, visual state management.

### 5. Discussion & Comment View

Full post view with comments:

- **Threaded Comments**: Nested replies up to 5 levels deep
- **Reply Function**: Inline reply form for any comment
- **Collapse/Expand**: Manage thread visibility
- **Author Highlighting**: "you" badge for current user's comments

**Implementation**: Recursive comment rendering, parent-child relationships, visual hierarchy with indentation and border indicators.

---

## 🎨 Design Decisions

### Color Palette

| Purpose | Color | Usage |
|---------|-------|-------|
| Background | `#dae0e6` | Page background, reduces eye strain |
| Card Background | `#ffffff` | Content containers, focus attention |
| Primary Text | `#1a1a1b` | Main content, high readability |
| Secondary Text | `#787c7e` | Metadata, timestamps |
| Accent/Links | `#0079d3` | Interactive elements, CTAs |
| Upvote | `#ff4500` | Positive vote indicator |
| Downvote | `#7193ff` | Negative vote indicator |
| Danger | `#ef4444` | Delete actions, warnings |

### Typography

- **Font Family**: System font stack for native feel and performance
- **Scale**: 10px (xs), 12px (sm), 14px (base), 16px (md), 18px (lg), 24px (xl)
- **Line Height**: 1.2 (headings), 1.5 (body), 1.7 (relaxed)

### Spacing System

Based on 4px unit:
- 4px (xs), 8px (sm), 12px (md), 16px (lg), 24px (xl), 32px (2xl)

### Layout Patterns

- **Header**: Fixed top, 56px height
- **Sidebar**: 280px fixed width, sticky positioning
- **Content**: Flexible width, max 700px for readability
- **Cards**: Subtle borders and shadows for depth
- **Modals**: Centered with backdrop blur effect

### Interaction Patterns

- **Hover States**: Subtle background color changes
- **Active States**: Clear color distinction (buttons, votes)
- **Focus States**: Visible outline for keyboard navigation
- **Transitions**: 150-200ms for smooth feedback

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 14.x or higher
- **npm**: Comes bundled with Node.js

To verify installation:
```bash
node --version
npm --version
```

### Installation & Running

#### Option 1: Using start.bat (Recommended for Windows)

1. Double-click `start.bat` in the project root
2. Wait for dependencies to install (first time only)
3. Browser will open automatically at `http://localhost:3000`

#### Option 2: Manual Commands

```bash
# Navigate to project directory
cd path/to/community-forum

# Install dependencies
npm install

# Start development server
npm start
```

The application will open in your default browser at `http://localhost:3000`.

### Stopping the Server

Press `Ctrl + C` in the terminal window to stop the development server.

---

## 📁 Project Structure

```
community-forum/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Header.css
│   │   ├── Sidebar.tsx     # Community navigation
│   │   ├── Sidebar.css
│   │   ├── PostList.tsx    # Post feed with sorting
│   │   ├── PostList.css
│   │   ├── PostCard.tsx    # Individual post preview
│   │   ├── PostCard.css
│   │   ├── PostDetail.tsx  # Full post view
│   │   ├── PostDetail.css
│   │   ├── CreatePostModal.tsx    # Post creation form
│   │   ├── CreatePostModal.css
│   │   ├── EditPostModal.tsx      # Post editing form
│   │   ├── DeleteConfirmModal.tsx # Delete confirmation
│   │   ├── DeleteConfirmModal.css
│   │   ├── VoteButtons.tsx        # Voting controls
│   │   ├── VoteButtons.css
│   │   ├── CommentItem.tsx        # Nested comment
│   │   └── CommentItem.css
│   ├── context/
│   │   └── ForumContext.tsx # Global state management
│   ├── data/
│   │   └── mockData.ts     # Sample data & utilities
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces
│   ├── App.tsx             # Root component
│   ├── App.css             # Layout styles
│   ├── index.tsx           # Entry point
│   └── index.css           # Global styles & variables
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
├── start.bat               # Windows startup script
└── README.md               # Documentation (this file)
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI component library |
| TypeScript | Type safety & developer experience |
| CSS3 | Styling with custom properties |
| Create React App | Build tooling & development server |

### Key Patterns Used

- **Context API**: Global state management without external libraries
- **useReducer**: Predictable state updates with actions
- **Functional Components**: Modern React with hooks
- **CSS Custom Properties**: Theming and design tokens
- **Responsive Design**: Flexbox layouts with breakpoints

---

## 📝 Usage Guide

### Creating a Post

1. Click the "Create Post" button in the header
2. Select a community from the dropdown
3. Enter a title (required, max 300 characters)
4. Write your content (required)
5. Optionally select tags for categorization
6. Click "Post" to publish

### Voting

- Click the up arrow to upvote (increases score)
- Click the down arrow to downvote (decreases score)
- Click the same arrow again to remove your vote
- Your vote state is preserved (orange = upvoted, blue = downvoted)

### Filtering & Sorting

- Click community names in the sidebar to filter by community
- Click tags to filter by tag type
- Use sort buttons (Hot, New, Top) to change post order
- Active filters appear in the sidebar with clear buttons

### Commenting

1. Click on a post to open the detail view
2. Type in the comment box at the top
3. Click "Comment" to post
4. Use "Reply" button on any comment to respond
5. Click collapse lines to hide nested threads

### Editing Your Posts

1. Find your post (look for posts by "demo_user")
2. Click the "Edit" button in the post footer
3. Modify title, content, or tags
4. Click "Save Changes"

### Deleting Your Posts

1. Click the "Delete" button on your post
2. Confirm deletion in the popup dialog
3. Post is permanently removed

---

## 🔧 Customization

### Changing the Theme

Edit CSS variables in `src/index.css`:

```css
:root {
  --color-bg: #dae0e6;           /* Background color */
  --color-accent: #0079d3;       /* Primary accent */
  --color-upvote: #ff4500;       /* Upvote color */
  --color-downvote: #7193ff;     /* Downvote color */
}
```

### Adding Communities

Edit `src/data/mockData.ts`:

```typescript
export const mockCommunities: Community[] = [
  // Add new community
  {
    id: 'comm-new',
    name: 'New Community',
    slug: 'new-community',
    description: 'Description here',
    memberCount: 1000,
    icon: '🆕'
  },
  // ... existing communities
];
```

### Adding Tags

Edit `src/data/mockData.ts`:

```typescript
export const mockTags: Tag[] = [
  // Add new tag
  { id: 'tag-new', name: 'New Tag', color: '#hexcolor' },
  // ... existing tags
];
```

---

## 📄 License

This project is provided as a demonstration/educational sample. Feel free to use and modify for learning purposes.

---

## 🤝 Contributing

This is a demo project. For improvements or bug fixes:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📞 Support

If you encounter issues:

1. Ensure Node.js and npm are properly installed
2. Delete `node_modules` folder and run `npm install` again
3. Check the terminal for error messages
4. Verify you're using a modern browser (Chrome, Firefox, Edge, Safari)

---

Built with ❤️ using React and TypeScript
