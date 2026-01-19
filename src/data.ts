import { Post } from './types';

export const communities = ['r/frontend', 'r/design', 'r/startups', 'r/ai', 'r/devops'];
export const tagPalette = ['React', 'UX', 'TypeScript', 'Career', 'Architecture', 'CSS', 'AI'];

export const initialPosts: Post[] = [
  {
    id: 'p1',
    title: 'Show & Tell: Lightweight forum UI pattern',
    content:
      'Built a content-focused layout that feels like Reddit + Medium. Focused on readable type scale, clean spacing, and low-friction interactions.',
    community: 'r/frontend',
    tags: ['React', 'UX'],
    score: 128,
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    comments: [
      {
        id: 'c1',
        author: 'ui_crafter',
        content: 'Love the card spacing and the sticky sort controls.',
        createdAt: Date.now() - 1000 * 60 * 20,
        children: [
          {
            id: 'c1-1',
            author: 'dev_notes',
            content: 'Agree—vote column feels tactile without clutter.',
            createdAt: Date.now() - 1000 * 60 * 12
          }
        ]
      }
    ]
  },
  {
    id: 'p2',
    title: 'How do you launch community betas fast?',
    content:
      'Looking for patterns to validate a niche quickly. What stack and community rituals worked for you? Bonus points for automation tips.',
    community: 'r/startups',
    tags: ['Architecture', 'Career'],
    score: 64,
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
    comments: []
  },
  {
    id: 'p3',
    title: 'Opinionated CSS spacing scale for content feeds',
    content:
      'Experimenting with an 8px base grid, 14px control height rhythm, and 20px card gutters to improve scan-ability on dense feeds.',
    community: 'r/design',
    tags: ['CSS', 'UX'],
    score: 92,
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    comments: []
  }
];
