export interface GrowthGoal {
  id: string;
  followerGoal: number;
  engagementGoal: 'likes' | 'comments' | 'shares';
  engagementTarget: number;
  timeframe: 7 | 15 | 30;
  progress: number;
  dailyTasks: Task[];
  startDate: string;
  isActive: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  type: 'engage' | 'post' | 'optimize' | 'research';
}

export interface ContentSuggestion {
  id: string;
  imageUrl: string;
  username: string;
  likes: number;
  comments: number;
  caption: string;
  isRepostSafe: boolean;
  creditTemplate: string;
}

export interface AnalyticsData {
  date: string;
  followers: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  reach: number;
}

export interface ProfileStats {
  followers: number;
  following: number;
  posts: number;
  avgLikes: number;
  avgComments: number;
  engagementRate: number;
  bestPostTime: string;
  topHashtags: string[];
}

export const mockProfileStats: ProfileStats = {
  followers: 12500,
  following: 890,
  posts: 245,
  avgLikes: 1250,
  avgComments: 89,
  engagementRate: 4.8,
  bestPostTime: '6:00 PM',
  topHashtags: ['#photography', '#nature', '#travel', '#art', '#food'],
};

export const mockAnalyticsData: AnalyticsData[] = [
  { date: 'Jan 1', followers: 10000, likes: 800, comments: 50, shares: 30, saves: 100, reach: 5000 },
  { date: 'Jan 5', followers: 10200, likes: 950, comments: 65, shares: 45, saves: 120, reach: 5500 },
  { date: 'Jan 10', followers: 10500, likes: 1100, comments: 80, shares: 60, saves: 150, reach: 6200 },
  { date: 'Jan 15', followers: 10800, likes: 1200, comments: 90, shares: 75, saves: 180, reach: 7000 },
  { date: 'Jan 20', followers: 11200, likes: 1350, comments: 105, shares: 90, saves: 210, reach: 7800 },
  { date: 'Jan 25', followers: 11800, likes: 1500, comments: 120, shares: 110, saves: 250, reach: 8500 },
  { date: 'Jan 30', followers: 12500, likes: 1650, comments: 140, shares: 130, saves: 290, reach: 9500 },
];

export const mockContentSuggestions: ContentSuggestion[] = [
  {
    id: '1',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    username: '@naturelover',
    likes: 15420,
    comments: 234,
    caption: 'Golden hour magic ✨',
    isRepostSafe: true,
    creditTemplate: '📸: @naturelover',
  },
  {
    id: '2',
    imageUrl: 'https://picsum.photos/400/400?random=2',
    username: '@traveler_john',
    likes: 8900,
    comments: 156,
    caption: 'Wanderlust 🌍',
    isRepostSafe: true,
    creditTemplate: '📸: @traveler_john',
  },
  {
    id: '3',
    imageUrl: 'https://picsum.photos/400/400?random=3',
    username: '@foodie_queen',
    likes: 22300,
    comments: 412,
    caption: 'Tasty treats 🍕',
    isRepostSafe: true,
    creditTemplate: '📸: @foodie_queen',
  },
  {
    id: '4',
    imageUrl: 'https://picsum.photos/400/400?random=4',
    username: '@art_creator',
    likes: 12100,
    comments: 289,
    caption: 'New piece 🎨',
    isRepostSafe: true,
    creditTemplate: '📸: @art_creator',
  },
];

export const mockGrowthGoal: GrowthGoal = {
  id: '1',
  followerGoal: 500,
  engagementGoal: 'likes',
  engagementTarget: 5000,
  timeframe: 30,
  progress: 65,
  startDate: '2026-01-15',
  isActive: true,
  dailyTasks: [
    { id: '1', title: 'Engage with 20 target accounts', description: 'Like and comment on posts from your niche', completed: true, type: 'engage' },
    { id: '2', title: 'Post carousel content', description: 'Share valuable content in carousel format', completed: true, type: 'post' },
    { id: '3', title: 'Optimize bio', description: 'Add relevant keywords to your bio', completed: false, type: 'optimize' },
    { id: '4', title: 'Research trending hashtags', description: 'Find 5 new hashtags in your niche', completed: false, type: 'research' },
    { id: '5', title: 'Reply to all comments', description: 'Engage with your community', completed: true, type: 'engage' },
  ],
};

export const aiRecommendations = [
  {
    id: '1',
    type: 'timing',
    title: 'Best Time to Post',
    description: 'Your audience is most active between 6 PM - 8 PM. Schedule your next post for maximum reach!',
    icon: 'clock',
  },
  {
    id: '2',
    type: 'hashtag',
    title: 'Trending Hashtags',
    description: 'Add #photography, #visualart, and #creative to reach 40% more audience.',
    icon: 'hash',
  },
  {
    id: '3',
    type: 'content',
    title: 'Content Strategy',
    description: 'Reels are getting 3x more reach than static posts. Consider creating more video content!',
    icon: 'video',
  },
  {
    id: '4',
    type: 'engagement',
    title: 'Engagement Boost',
    description: 'Posts with questions get 2x more comments. Try adding a question to your caption.',
    icon: 'message',
  },
];
