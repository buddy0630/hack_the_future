import { Issue, Comment, IssueCategory } from './types';

export const DISTRICTS = [
  'Downtown',
  'North End',
  'South Bay',
  'West Village',
  'East Side',
  'Harbor District',
];

export const CATEGORIES: { value: IssueCategory; label: string; icon: string }[] = [
  { value: 'roads', label: 'Roads & Infrastructure', icon: '🛣️' },
  { value: 'safety', label: 'Public Safety', icon: '🚨' },
  { value: 'public-spaces', label: 'Public Spaces', icon: '🏞️' },
  { value: 'environment', label: 'Environment', icon: '🌳' },
  { value: 'utilities', label: 'Utilities', icon: '💡' },
  { value: 'youth-services', label: 'Youth Services', icon: '🎓' },
  { value: 'transportation', label: 'Transportation', icon: '🚌' },
  { value: 'housing', label: 'Housing', icon: '🏠' },
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: '1',
    title: 'Pothole on Main Street causing traffic hazards',
    description: 'Large pothole has formed at the intersection of Main St and 5th Ave. It\'s about 2 feet wide and 6 inches deep, causing vehicles to swerve dangerously. This has been growing worse over the past month and needs immediate attention.',
    category: 'roads',
    location: 'Main St & 5th Ave',
    district: 'Downtown',
    status: 'in-process',
    votes: 247,
    commentCount: 18,
    author: 'Sarah Johnson',
    createdAt: new Date('2025-10-15'),
    updatedAt: new Date('2025-11-01'),
    tags: ['urgent', 'safety'],
    statusHistory: [
      { status: 'new', date: new Date('2025-10-15') },
      { status: 'in-process', date: new Date('2025-11-01'), note: 'Crew scheduled for next week' },
    ],
  },
  {
    id: '2',
    title: 'Broken streetlights in Jefferson Park',
    description: 'Multiple streetlights have been out for over two weeks in Jefferson Park, making it unsafe to walk through after dark. Affects at least 8-10 lights along the main path.',
    category: 'safety',
    location: 'Jefferson Park, North Path',
    district: 'North End',
    status: 'new',
    votes: 189,
    commentCount: 12,
    author: 'Mike Chen',
    createdAt: new Date('2025-10-28'),
    updatedAt: new Date('2025-10-28'),
    tags: ['safety', 'parks'],
    statusHistory: [
      { status: 'new', date: new Date('2025-10-28') },
    ],
  },
  {
    id: '3',
    title: 'Graffiti vandalism at Washington Street bus stop',
    description: 'Bus shelter has been heavily tagged with graffiti. Also, the bench is broken and there\'s trash accumulating. This is a busy stop used by many students.',
    category: 'public-spaces',
    location: 'Washington St Bus Stop #42',
    district: 'West Village',
    status: 'fixed',
    votes: 156,
    commentCount: 8,
    author: 'Alex Rivera',
    createdAt: new Date('2025-09-20'),
    updatedAt: new Date('2025-10-25'),
    tags: ['vandalism', 'transit'],
    statusHistory: [
      { status: 'new', date: new Date('2025-09-20') },
      { status: 'in-process', date: new Date('2025-10-05'), note: 'Cleaning scheduled' },
      { status: 'fixed', date: new Date('2025-10-25'), note: 'Shelter cleaned, bench replaced' },
    ],
  },
  {
    id: '4',
    title: 'Lack of recycling bins at Riverside Community Center',
    description: 'Our community center only has trash cans, no recycling bins. This leads to recyclables going to landfill. With so many youth programs here, it would be great to set a better example for sustainability.',
    category: 'environment',
    location: 'Riverside Community Center',
    district: 'South Bay',
    status: 'in-process',
    votes: 203,
    commentCount: 24,
    author: 'Jessica Martinez',
    createdAt: new Date('2025-10-10'),
    updatedAt: new Date('2025-11-03'),
    tags: ['sustainability', 'youth'],
    statusHistory: [
      { status: 'new', date: new Date('2025-10-10') },
      { status: 'in-process', date: new Date('2025-11-03'), note: 'Bins ordered, installation pending' },
    ],
  },
  {
    id: '5',
    title: 'Frequent power outages in Harbor District',
    description: 'Our neighborhood has experienced 4 power outages in the last month, each lasting 2-4 hours. This disrupts work, school, and daily life. We need infrastructure upgrades.',
    category: 'utilities',
    location: 'Harbor District, Bay Street area',
    district: 'Harbor District',
    status: 'new',
    votes: 312,
    commentCount: 45,
    author: 'David Park',
    createdAt: new Date('2025-11-02'),
    updatedAt: new Date('2025-11-02'),
    tags: ['urgent', 'infrastructure'],
    statusHistory: [
      { status: 'new', date: new Date('2025-11-02') },
    ],
  },
  {
    id: '6',
    title: 'Need more after-school programs for teens',
    description: 'There are limited options for teenagers after school in the East Side. Most programs are for younger kids. We need more sports, arts, and STEM activities for ages 13-18 to keep youth engaged.',
    category: 'youth-services',
    location: 'East Side Recreation Department',
    district: 'East Side',
    status: 'not-fixed',
    votes: 278,
    commentCount: 32,
    author: 'Tanya Williams',
    createdAt: new Date('2025-08-15'),
    updatedAt: new Date('2025-10-01'),
    tags: ['youth', 'education'],
    statusHistory: [
      { status: 'new', date: new Date('2025-08-15') },
      { status: 'in-process', date: new Date('2025-09-10'), note: 'Proposal under review' },
      { status: 'not-fixed', date: new Date('2025-10-01'), note: 'Budget constraints - revisiting next fiscal year' },
    ],
  },
  {
    id: '7',
    title: 'Bus route 12 frequently runs late',
    description: 'Route 12 is consistently 10-20 minutes behind schedule, especially during morning rush. Many students and workers rely on this route. Better scheduling or more buses needed.',
    category: 'transportation',
    location: 'Route 12 - Multiple stops',
    district: 'Downtown',
    status: 'in-process',
    votes: 421,
    commentCount: 67,
    author: 'Omar Hassan',
    createdAt: new Date('2025-10-01'),
    updatedAt: new Date('2025-11-05'),
    tags: ['transit', 'urgent'],
    statusHistory: [
      { status: 'new', date: new Date('2025-10-01') },
      { status: 'in-process', date: new Date('2025-11-05'), note: 'Transit authority investigating route optimization' },
    ],
  },
  {
    id: '8',
    title: 'Overgrown vegetation blocking sidewalk on Elm Street',
    description: 'Trees and bushes have grown over the sidewalk, forcing pedestrians to walk in the street. Particularly dangerous for wheelchair users and parents with strollers.',
    category: 'public-spaces',
    location: 'Elm Street between 2nd and 4th',
    district: 'North End',
    status: 'fixed',
    votes: 134,
    commentCount: 9,
    author: 'Linda Thompson',
    createdAt: new Date('2025-10-20'),
    updatedAt: new Date('2025-11-06'),
    tags: ['accessibility', 'safety'],
    statusHistory: [
      { status: 'new', date: new Date('2025-10-20') },
      { status: 'in-process', date: new Date('2025-11-01'), note: 'Parks crew assigned' },
      { status: 'fixed', date: new Date('2025-11-06'), note: 'Vegetation trimmed, sidewalk clear' },
    ],
  },
];

export const MOCK_COMMENTS: { [issueId: string]: Comment[] } = {
  '1': [
    {
      id: 'c1',
      issueId: '1',
      author: 'Marcus Lee',
      text: 'I drive through here daily and can confirm this is getting worse. Nearly damaged my tire yesterday.',
      createdAt: new Date('2025-10-16'),
    },
    {
      id: 'c2',
      issueId: '1',
      author: 'City Works Dept',
      text: 'Thank you for reporting. We have scheduled a repair crew for November 8th. Weather permitting, this should be fixed within the week.',
      createdAt: new Date('2025-11-01'),
    },
    {
      id: 'c3',
      issueId: '1',
      author: 'Sarah Johnson',
      text: 'Great to hear! Thank you for the update.',
      createdAt: new Date('2025-11-01'),
    },
  ],
  '2': [
    {
      id: 'c4',
      issueId: '2',
      author: 'Emily Rodriguez',
      text: 'Yes! I avoid the park at night now because it\'s so dark. This needs attention.',
      createdAt: new Date('2025-10-29'),
    },
    {
      id: 'c5',
      issueId: '2',
      author: 'James Wilson',
      text: 'Called the city twice about this. Hoping this report helps get it fixed.',
      createdAt: new Date('2025-11-02'),
    },
  ],
  '5': [
    {
      id: 'c6',
      issueId: '5',
      author: 'Lisa Chen',
      text: 'Same here! Lost all my refrigerated food during the last outage. This is unacceptable.',
      createdAt: new Date('2025-11-03'),
    },
    {
      id: 'c7',
      issueId: '5',
      author: 'Robert Kim',
      text: 'Working from home is impossible with these outages. Our grid needs serious upgrades.',
      createdAt: new Date('2025-11-04'),
    },
  ],
};

// Helper function to calculate "attention score" for sorting
export function calculateAttention(issue: Issue): number {
  const daysSinceUpdate = Math.floor(
    (Date.now() - issue.updatedAt.getTime()) / (1000 * 60 * 60 * 24)
  );
  const recencyBonus = Math.max(0, 30 - daysSinceUpdate) / 30;
  return issue.votes * 2 + issue.commentCount * 5 + recencyBonus * 50;
}

// Get trending issues (top 3 by attention)
export function getTrendingIssues(): Issue[] {
  return [...MOCK_ISSUES]
    .sort((a, b) => calculateAttention(b) - calculateAttention(a))
    .slice(0, 3);
}
