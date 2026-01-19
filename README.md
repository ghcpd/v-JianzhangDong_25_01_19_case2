# Community Discussion Forum

A modern, Reddit-like community discussion forum built with **React.js** and **TypeScript**. This application provides an interactive platform for users to create posts, engage in discussions, vote on content, and discover trending topics across various communities.

## 🌐 Real-World Use Case

This forum simulates a real-world community discussion platform where users can:
- Browse different topic-based communities (Technology, Gaming, Science, Programming, etc.)
- Create and share posts with rich content
- Participate in threaded discussions with nested comments
- Vote on posts and comments to surface quality content
- Filter and sort content based on their preferences

## ✨ Features

### 1. Create a Post
Users can create new posts with the following capabilities:
- **Title**: Clear, descriptive post titles (up to 200 characters)
- **Content**: Rich text content for detailed discussions
- **Community Selection**: Choose which community/sub-forum to post in
- **Tags**: Optional comma-separated tags for better discoverability

**Implementation**: The `CreatePost` component provides a modal form with validation. Posts are instantly added to the feed with metadata including author, timestamp, and initial vote counts.

### 2. Edit & Delete Posts
Post owners have full control over their content:
- **Edit**: Modify post title, content, community, or tags
- **Delete**: Remove posts with confirmation prompts to prevent accidental deletion
- **Owner Verification**: Only the post author can see and use these actions

**Implementation**: The `PostItem` component checks if the current user is the post owner and conditionally renders edit/delete buttons. Deletion triggers a browser confirmation dialog for safety.

### 3. Post List & Sorting
A comprehensive feed view with multiple viewing options:
- **Sorting Options**:
  - **🔥 Hot**: Algorithm-based sorting combining score and recency (default)
  - **🆕 New**: Chronological order showing latest posts first
  - **⭐ Top**: Highest-voted posts appear first
- **Filtering**:
  - Filter by specific communities
  - Filter by tags
  - Active filter chips with easy removal
- **Responsive Layout**: Card-based design optimized for content scanning

**Implementation**: The `PostList` component manages filter and sort state. The sorting algorithm for "Hot" uses a decay function: `score / (age + 2)^1.5` to balance popularity with freshness.

### 4. Voting System
Reddit-style voting mechanism with real-time updates:
- **Upvote/Downvote**: Click arrow buttons to vote
- **Vote Toggle**: Click again to remove your vote
- **Visual Feedback**: 
  - Orange color for upvotes
  - Blue color for downvotes
  - Score display shows net votes (upvotes - downvotes)
- **Persistent State**: User votes are tracked throughout the session

**Implementation**: Votes are managed via React state with `Map` objects tracking user votes per post/comment. The vote handler updates both the post data and user vote state, with visual feedback through CSS classes.

### 5. Discussion & Comment View
Full post detail view with nested commenting:
- **Full Content Display**: Read complete post without truncation
- **Nested Comments**: Tree-structured comments with replies
- **Visual Hierarchy**: Indentation and borders show comment depth
- **Reply System**: Reply to any comment, creating nested discussions
- **Comment Voting**: Vote on individual comments
- **Back Navigation**: Easy return to the main feed

**Implementation**: The `PostDetail` component displays the full post and builds a comment tree structure. The `Comment` component recursively renders replies with increasing indentation (up to 5 levels). Comments are stored with parent-child relationships using `parentId` references.

## 🎨 Design Decisions

### Color Palette
- **Background**: Light gray (#f5f5f5) for reduced eye strain
- **Cards**: White (#ffffff) with subtle shadows for depth
- **Primary Actions**: Orange-red (#ff4500) inspired by Reddit
- **Links/Info**: Blue (#0079d3) for clarity
- **Upvotes**: Orange (#ff4500) - warm, positive
- **Downvotes**: Blue (#7193ff) - cool, neutral

### Typography
- **Font Family**: System font stack for native feel and performance
- **Hierarchy**: 
  - Post titles: 18px (feed), 28px (detail)
  - Body text: 14-16px for readability
  - Metadata: 12-13px for secondary info
- **Line Height**: 1.6-1.7 for comfortable reading

### Layout
- **Max Width**: 1200px for optimal reading line length
- **Spacing**: 8px base unit for consistent rhythm
- **Card Layout**: Voting panel on left, content on right (desktop)
- **Sticky Elements**: Header and filter bar remain accessible while scrolling

### Interaction Patterns
- **Hover Effects**: Subtle elevation and color changes
- **Click Feedback**: Visual state changes for all interactive elements
- **Confirmations**: Destructive actions require confirmation
- **Modal Overlays**: Focus user attention on creation/editing tasks

### Responsive Design
- **Mobile-First**: Stacks voting panel above content on small screens
- **Touch-Friendly**: Larger hit areas for buttons
- **Flexible Grids**: Adapts to various screen sizes
- **Collapsible Filters**: Vertical layout on mobile

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### Installation & Running

#### Option 1: Using start.bat (Windows - Recommended)
1. Navigate to the project directory
2. Double-click `start.bat` or run it from command prompt:
   ```batch
   start.bat
   ```
3. The script will:
   - Check if Node.js is installed
   - Install dependencies automatically (first run only)
   - Start the development server
   - Open your default browser to http://localhost:3000

#### Option 2: Manual Installation
1. Open a terminal in the project directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open http://localhost:3000 in your browser

### First Time Setup
The first run will take a few minutes to install all dependencies. Subsequent runs will be much faster.

## 📁 Project Structure

```
community-discussion-forum/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Top navigation bar
│   │   ├── PostList.tsx        # Feed view with filters and sorting
│   │   ├── PostItem.tsx        # Individual post card
│   │   ├── CreatePost.tsx      # Modal form for creating/editing posts
│   │   ├── PostDetail.tsx      # Full post view with comments
│   │   └── Comment.tsx         # Recursive comment component
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # Application styles
│   ├── index.tsx               # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── start.bat                   # Windows startup script
└── README.md                   # This file
```

## 🛠️ Technology Stack

- **React 18.2**: Modern React with Hooks
- **TypeScript 4.9**: Type-safe development
- **CSS3**: Custom styling without external libraries
- **React Scripts 5.0**: Build tooling and development server

## 📖 Usage Guide

### Creating a Post
1. Click the "**+ Create Post**" button in the header
2. Select a community from the dropdown
3. Enter a title and content
4. Optionally add tags (comma-separated)
5. Click "**Create Post**" to publish

### Voting on Content
- Click the **▲** arrow to upvote
- Click the **▼** arrow to downvote
- Click again to remove your vote
- Watch the score update in real-time

### Viewing and Commenting
1. Click on any post card to view full details
2. Read the complete content
3. Scroll down to see existing comments
4. Type in the comment box and click "**Comment**" to add your thoughts
5. Click "**💬 Reply**" on any comment to create nested discussions

### Filtering and Sorting
- Use the **Hot/New/Top** buttons to change sort order
- Select a community from the dropdown to filter
- Select a tag to see related posts
- Click the **×** on filter chips to clear filters

### Editing and Deleting
- Look for **✏️ Edit** and **🗑️ Delete** buttons on your own posts
- Edit opens the same form with pre-filled data
- Delete asks for confirmation before removing

## 🔧 Development Notes

### State Management
- Local React state with hooks (useState)
- No external state library needed for this scope
- User votes tracked in Map objects for O(1) lookup

### Data Structure
- Posts and comments stored in flat arrays
- Comment tree built dynamically using parent-child relationships
- Efficient filtering and sorting on render

### Future Enhancements
- User authentication and profiles
- Real backend API integration
- Image/media uploads
- Search functionality
- Notification system
- Moderation tools
- Dark mode

## 📝 Code Quality

- **Type Safety**: Full TypeScript coverage
- **Comments**: Comprehensive documentation in code
- **Naming**: Clear, descriptive variable and function names
- **Structure**: Modular component architecture
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is occupied:
1. Stop the process using port 3000
2. Or set a different port: `set PORT=3001 && npm start`

### Dependencies Not Installing
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Browser Doesn't Open Automatically
Manually navigate to http://localhost:3000 after starting the server

## 📄 License

This is a demonstration project for educational purposes.

## 👨‍💻 Author

Built as a showcase of modern React development practices and UI design principles.

---

**Enjoy discussing with the community! 🌐💬**
