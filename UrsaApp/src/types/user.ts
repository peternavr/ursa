export interface ParentProfile {
  id: string;
  email?: string;
  name: string;
  isGuest: boolean;
  voiceId?: string;
  createdAt: Date;
  updatedAt: Date;
  hasCompletedOnboarding: boolean;
  coppaConsent: boolean;
  termsAccepted: boolean;
}

export interface ChildProfile {
  id: string;
  parentId: string;
  name: string;
  age: number;
  avatarColor?: string;
  readingLevel: 'beginner' | 'intermediate' | 'advanced';
  createdAt: Date;
  updatedAt: Date;
  preferences: {
    questionDifficulty: 'easy' | 'medium' | 'hard';
    autoPageTurn: boolean;
    sessionTimeLimit?: number; // in minutes
  };
}

export type UserType = 'parent' | 'child';

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: ParentProfile | null;
  activeChild: ChildProfile | null;
  isUrsaMode: boolean;
}

export interface UserSession {
  userId: string;
  userType: UserType;
  startTime: Date;
  lastActivity: Date;
}