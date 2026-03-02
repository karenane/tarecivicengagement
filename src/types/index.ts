export interface UserProfile {
  name: string;
  country: string;
  state: string;
  lga: string;
  avatar?: string;
  joinedDate: string;
}

export interface Post {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  mediaType?: 'image' | 'video' | 'document';
  mediaUrl?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked?: boolean;
  type?: 'regular' | 'verification';
  level?: 'national' | 'state' | 'local';
  verificationStatus?: 'verified' | 'pending' | 'disputed';
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  author: string;
  status: 'active' | 'closed' | 'pending';
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  deadline: string;
  category: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  source: string;
  sourceAvatar?: string;
  sourceRole?: string;
  level: 'national' | 'state' | 'local';
  date: string;
  isRead?: boolean;
  type?: 'memo' | 'message' | 'video' | 'campaign';
  videoUrl?: string;
  recipientCount?: number;
}
