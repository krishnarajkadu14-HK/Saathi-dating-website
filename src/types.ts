export type RouteView =
  | 'landing'
  | 'auth'
  | 'profile-creation'
  | 'dashboard'
  | 'discover'
  | 'matches'
  | 'messages'
  | 'settings';

export type AuthMode = 'login' | 'signup';

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  location: string;
  shortLocation: string;
  profession: string;
  education: string;
  bio: string;
  photo: string;
  interests: string[];
  lookingFor: string;
  interestedIn: string;
  sundayPrompt: string;
  partnerQualityPrompt: string;
  email: string;
}

export interface DiscoverProfile {
  id: string;
  name: string;
  firstName: string;
  age: number;
  location: string;
  shortLocation: string;
  distance: string;
  distanceMiles: number;
  profession: string;
  bio: string;
  photo: string;
  tags: string[];
  sharedCount: number;
  verified: boolean;
  online: boolean;
  matchedLabel?: string;
  isRecentMatch?: boolean;
  hasChatted?: boolean;
  likesYou?: boolean;
  prompts?: { question: string; answer: string }[];
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

export interface ActivityItem {
  id: string;
  profileId?: string;
  actorName: string;
  text: string;
  timestamp: string;
  icon?: 'star' | 'heart' | 'message';
  photo?: string;
}

export interface PrivacySettings {
  showOnlineStatus: boolean;
  pauseDiscovery: boolean;
}

export interface NotificationSettings {
  newMatches: boolean;
  directMessages: boolean;
}

export interface BlockedUser {
  id: string;
  name: string;
  reason: string;
  date: string;
}

export interface AppSettings {
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  blockedUsers: BlockedUser[];
}

export interface DiscoverFilters {
  minAge: number;
  maxAge: number;
  maxDistance: number;
  interest: string;
}

export interface AppState {
  isAuthenticated: boolean;
  user: UserProfile;
  matchIds: string[];
  passedIds: string[];
  likedIds: string[];
  superLikedIds: string[];
  conversations: Record<string, ChatMessage[]>;
  unreadCounts: Record<string, number>;
  activity: ActivityItem[];
  settings: AppSettings;
  filters: DiscoverFilters;
}
