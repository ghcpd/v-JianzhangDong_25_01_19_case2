/**
 * =============================================================================
 * MOCK DATA FOR COMMUNITY DISCUSSION FORUM
 * =============================================================================
 * 
 * This file contains sample data to populate the forum for demonstration.
 * In a production app, this would come from an API/database.
 * 
 * Data Design:
 * - Communities are pre-defined topic areas
 * - Tags provide cross-community categorization
 * - Posts and comments have realistic timestamps and scores
 * - User votes are initialized to simulate existing interactions
 */

import { Community, Tag, Post, Comment, User } from '../types';

/**
 * Utility function to generate unique IDs
 * Uses random string generation for simplicity
 */
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11);
};

/**
 * Get timestamp for X hours ago
 * Useful for creating realistic mock timestamps
 */
const hoursAgo = (hours: number): number => {
  return Date.now() - hours * 60 * 60 * 1000;
};

/**
 * Mock current user
 * Represents the logged-in user for demo purposes
 */
export const mockCurrentUser: User = {
  id: 'user-current',
  username: 'demo_user',
  karma: 1234,
  createdAt: hoursAgo(24 * 365) // 1 year ago
};

/**
 * Available communities (sub-forums)
 * Each has a unique theme and icon for visual distinction
 */
export const mockCommunities: Community[] = [
  {
    id: 'comm-tech',
    name: 'Technology',
    slug: 'technology',
    description: 'The latest in tech news, gadgets, and innovations',
    memberCount: 15420000,
    icon: '💻'
  },
  {
    id: 'comm-gaming',
    name: 'Gaming',
    slug: 'gaming',
    description: 'For gamers, by gamers. All platforms welcome!',
    memberCount: 8930000,
    icon: '🎮'
  },
  {
    id: 'comm-science',
    name: 'Science',
    slug: 'science',
    description: 'Share and discuss scientific discoveries and research',
    memberCount: 5670000,
    icon: '🔬'
  },
  {
    id: 'comm-movies',
    name: 'Movies',
    slug: 'movies',
    description: 'Discuss films, reviews, and cinema news',
    memberCount: 4230000,
    icon: '🎬'
  },
  {
    id: 'comm-books',
    name: 'Books',
    slug: 'books',
    description: 'For book lovers and literary discussions',
    memberCount: 2180000,
    icon: '📚'
  },
  {
    id: 'comm-music',
    name: 'Music',
    slug: 'music',
    description: 'All genres, all artists, all music lovers',
    memberCount: 3450000,
    icon: '🎵'
  }
];

/**
 * Available tags for post categorization
 * Colors are chosen for good contrast on light backgrounds
 */
export const mockTags: Tag[] = [
  { id: 'tag-discussion', name: 'Discussion', color: '#3b82f6' },
  { id: 'tag-question', name: 'Question', color: '#10b981' },
  { id: 'tag-news', name: 'News', color: '#ef4444' },
  { id: 'tag-review', name: 'Review', color: '#8b5cf6' },
  { id: 'tag-tutorial', name: 'Tutorial', color: '#f59e0b' },
  { id: 'tag-ama', name: 'AMA', color: '#ec4899' }
];

/**
 * Sample posts for the forum
 * Distributed across communities with varying engagement levels
 */
export const mockPosts: Post[] = [
  {
    id: 'post-1',
    title: 'The new AI chip from NVIDIA is absolutely insane - Here\'s what you need to know',
    content: `Just got my hands on the specs for NVIDIA's latest AI accelerator and I'm blown away by the improvements.

Key highlights:
- 4x improvement in inference performance
- 50% reduction in power consumption
- New tensor cores optimized for transformer architectures
- Support for larger context windows in LLMs

What are your thoughts on how this will affect the AI landscape? I think we're about to see a massive shift in what's possible with local AI processing.

The pricing seems competitive too, though I'm curious to see real-world benchmarks from independent reviewers.`,
    communityId: 'comm-tech',
    authorId: 'user-1',
    authorName: 'tech_enthusiast',
    tags: ['tag-news', 'tag-discussion'],
    score: 2847,
    commentCount: 342,
    createdAt: hoursAgo(4),
    updatedAt: hoursAgo(4),
    userVote: 'up'
  },
  {
    id: 'post-2',
    title: 'What game are you sinking the most hours into right now?',
    content: `I've been completely addicted to Elden Ring 2 since launch. Already put in 80+ hours and I feel like I've barely scratched the surface.

The world design is even more intricate than the first game, and the new mechanics they've added make combat feel fresh while keeping that Souls-like challenge we all love.

What are you all playing? Looking for recommendations for when I eventually finish this masterpiece!`,
    communityId: 'comm-gaming',
    authorId: 'user-2',
    authorName: 'casual_gamer',
    tags: ['tag-discussion'],
    score: 1523,
    commentCount: 567,
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(6),
    userVote: null
  },
  {
    id: 'post-3',
    title: 'Breakthrough in quantum computing: Scientists achieve 99.9% gate fidelity',
    content: `A team at MIT has published a paper demonstrating quantum gates with 99.9% fidelity, a major milestone for practical quantum computing.

This means error rates are now low enough that error correction becomes viable, potentially opening the door to fault-tolerant quantum computers.

Key implications:
1. Quantum advantage for real-world problems becomes more realistic
2. Cryptography needs to adapt faster than anticipated
3. Drug discovery and materials science could see major breakthroughs

Link to the paper in comments. Would love to discuss the technical details with anyone interested!`,
    communityId: 'comm-science',
    authorId: 'user-3',
    authorName: 'quantum_enthusiast',
    tags: ['tag-news', 'tag-discussion'],
    score: 3421,
    commentCount: 189,
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(2),
    userVote: 'up'
  },
  {
    id: 'post-4',
    title: 'Just watched "Echoes of Tomorrow" - No spoilers review',
    content: `Finally got to see the new Christopher Nolan film and... wow. Just wow.

Without giving anything away:
- The cinematography is absolutely stunning (IMAX is a must)
- The score by Hans Zimmer is possibly his best work
- The plot will have you thinking for days
- Runtime is 2h45m but it flies by

I'd rate it 9/10. The only minor criticism is that some dialogue gets drowned out by the music, classic Nolan.

Has anyone else seen it? Planning to go again this weekend!`,
    communityId: 'comm-movies',
    authorId: 'user-4',
    authorName: 'film_buff',
    tags: ['tag-review'],
    score: 892,
    commentCount: 234,
    createdAt: hoursAgo(8),
    updatedAt: hoursAgo(8),
    userVote: null
  },
  {
    id: 'post-5',
    title: 'How do you organize your reading list? Looking for tips!',
    content: `I have a problem - my "to read" pile is now taller than my "read" pile, and it's only growing.

Currently I'm using a combination of Goodreads and a physical notebook, but I feel like I'm not being efficient.

Questions for the community:
- How do you decide what to read next?
- Do you track your reading progress digitally or physically?
- How do you handle series vs. standalone books?
- Any apps you'd recommend?

Would love to hear your systems and tips!`,
    communityId: 'comm-books',
    authorId: 'user-5',
    authorName: 'book_worm',
    tags: ['tag-question'],
    score: 456,
    commentCount: 89,
    createdAt: hoursAgo(12),
    updatedAt: hoursAgo(12),
    userVote: null
  },
  {
    id: 'post-6',
    title: 'Tutorial: Building your first mechanical keyboard from scratch',
    content: `After months of research and several failed attempts, I've finally built my dream keyboard. Here's a comprehensive guide for beginners.

**What you'll need:**
- PCB (I recommend the DZ60 for beginners)
- Switches (Gateron Browns are a good starting point)
- Keycaps (PBT > ABS for durability)
- Stabilizers (don't skip lubing these!)
- Case and plate
- Soldering iron (or go hot-swap)

**Steps:**
1. Test your PCB first
2. Install stabilizers
3. Install switches
4. Solder (if not hot-swap)
5. Flash firmware
6. Add keycaps
7. Enjoy!

Full detailed guide with pictures in the comments. Happy to answer any questions!`,
    communityId: 'comm-tech',
    authorId: 'user-6',
    authorName: 'kb_builder',
    tags: ['tag-tutorial'],
    score: 1876,
    commentCount: 156,
    createdAt: hoursAgo(18),
    updatedAt: hoursAgo(18),
    userVote: 'up'
  },
  {
    id: 'post-7',
    title: 'Unpopular opinion: Modern games are too long',
    content: `I've been gaming for 20+ years and I'm starting to feel like games are becoming unnecessarily bloated.

Don't get me wrong, I love open world games, but:
- Not every game needs to be 100+ hours
- Side quests often feel like padding
- I'd rather have 20 hours of great content than 80 hours of mediocre content

Games like Portal 2, Celeste, and Hades prove that shorter games can be incredibly impactful and replayable.

Am I alone in this? Or is the industry responding to perceived value = hours of content?`,
    communityId: 'comm-gaming',
    authorId: 'user-7',
    authorName: 'retro_player',
    tags: ['tag-discussion'],
    score: 2341,
    commentCount: 892,
    createdAt: hoursAgo(1),
    updatedAt: hoursAgo(1),
    userVote: null
  },
  {
    id: 'post-8',
    title: 'AMA: I\'m a professional film composer - Ask me anything!',
    content: `Hey everyone! I've been composing music for film and TV for the past 15 years. My work includes several indie films, a Netflix series, and some video game soundtracks.

I'm here to answer any questions about:
- The creative process of scoring to picture
- Technical aspects (DAWs, orchestration, mixing)
- Breaking into the industry
- What it's like working with directors
- Anything else you're curious about!

Will be answering questions for the next few hours. Fire away!`,
    communityId: 'comm-music',
    authorId: 'user-8',
    authorName: 'composer_pro',
    tags: ['tag-ama'],
    score: 3892,
    commentCount: 445,
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(3),
    userVote: null
  }
];

/**
 * Sample comments for posts
 * Demonstrates nested/threaded comment structure
 */
export const mockComments: Comment[] = [
  // Comments for post-1 (NVIDIA AI chip)
  {
    id: 'comment-1',
    postId: 'post-1',
    parentId: null,
    authorId: 'user-9',
    authorName: 'ml_engineer',
    content: 'This is going to be huge for edge AI applications. Currently we have to make so many compromises to run models locally. With these specs, we might finally be able to run production-quality models on consumer hardware.',
    score: 542,
    createdAt: hoursAgo(3.5),
    updatedAt: hoursAgo(3.5),
    userVote: 'up'
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    parentId: 'comment-1',
    authorId: 'user-10',
    authorName: 'startup_founder',
    content: 'Exactly what I was thinking! Our entire product roadmap might need to be revised. We\'ve been assuming cloud-only for our AI features, but this could change everything.',
    score: 234,
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(3),
    userVote: null
  },
  {
    id: 'comment-3',
    postId: 'post-1',
    parentId: 'comment-1',
    authorId: 'user-11',
    authorName: 'skeptical_dev',
    content: 'Let\'s wait for independent benchmarks before getting too excited. Remember the gap between marketing specs and real-world performance with the last generation.',
    score: 187,
    createdAt: hoursAgo(2.5),
    updatedAt: hoursAgo(2.5),
    userVote: null
  },
  {
    id: 'comment-4',
    postId: 'post-1',
    parentId: null,
    authorId: 'user-12',
    authorName: 'hardware_reviewer',
    content: 'I have a review unit coming next week. Will post detailed benchmarks with various LLMs and image generation models. Stay tuned!',
    score: 892,
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(3),
    userVote: 'up'
  },
  {
    id: 'comment-5',
    postId: 'post-1',
    parentId: 'comment-4',
    authorId: 'user-current',
    authorName: 'demo_user',
    content: 'Looking forward to your review! Would be great if you could include some memory bandwidth tests too.',
    score: 45,
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(2),
    userVote: null
  },

  // Comments for post-7 (Games too long)
  {
    id: 'comment-6',
    postId: 'post-7',
    parentId: null,
    authorId: 'user-13',
    authorName: 'indie_dev',
    content: 'As a game developer, I completely agree. The pressure to pad games comes from publishers who think longer = more value. It\'s frustrating because it often hurts the core experience.',
    score: 756,
    createdAt: hoursAgo(0.5),
    updatedAt: hoursAgo(0.5),
    userVote: 'up'
  },
  {
    id: 'comment-7',
    postId: 'post-7',
    parentId: 'comment-6',
    authorId: 'user-14',
    authorName: 'busy_parent',
    content: 'This is why I\'ve almost exclusively switched to indie games. I can actually finish them! Haven\'t completed a AAA game in years.',
    score: 234,
    createdAt: hoursAgo(0.4),
    updatedAt: hoursAgo(0.4),
    userVote: null
  },
  {
    id: 'comment-8',
    postId: 'post-7',
    parentId: null,
    authorId: 'user-15',
    authorName: 'completionist',
    content: 'Disagree strongly. I want value for my $60-70. If I\'m paying that much, I expect at least 50 hours of content.',
    score: 123,
    createdAt: hoursAgo(0.8),
    updatedAt: hoursAgo(0.8),
    userVote: 'down'
  },
  {
    id: 'comment-9',
    postId: 'post-7',
    parentId: 'comment-8',
    authorId: 'user-7',
    authorName: 'retro_player',
    content: 'But is it really value if half of that time is repetitive fetch quests? Quality over quantity, friend.',
    score: 445,
    createdAt: hoursAgo(0.6),
    updatedAt: hoursAgo(0.6),
    userVote: null
  }
];

/**
 * Helper function to format relative time
 * Converts timestamps to human-readable format
 */
export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
};

/**
 * Format large numbers with abbreviations
 * e.g., 1500 -> 1.5k, 1500000 -> 1.5M
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return num.toString();
};
