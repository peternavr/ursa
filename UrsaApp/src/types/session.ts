export interface ReadingSession {
  id: string;
  childId: string;
  bookId: string;
  startTime: Date;
  endTime?: Date;
  currentPage: number;
  pagesRead: number[];
  questionsAnswered: QuestionResponse[];
  sessionStatus: SessionStatus;
  pausedAt?: Date;
  totalPauseTime: number; // in seconds
  engagementScore?: number;
}

export type SessionStatus = 
  | 'active'
  | 'paused'
  | 'completed'
  | 'abandoned';

export interface QuestionResponse {
  questionId: string;
  pageNumber: number;
  question: string;
  responseText?: string;
  responseAudioUrl?: string;
  answeredAt: Date;
  responseTime: number; // in seconds
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface SessionAnalytics {
  sessionId: string;
  totalReadingTime: number; // in minutes
  averagePageTime: number; // in seconds
  questionsAnsweredCount: number;
  questionsSkippedCount: number;
  engagementLevel: 'low' | 'medium' | 'high';
  completionRate: number; // percentage
}

export interface ReadingStreak {
  childId: string;
  currentStreak: number; // days
  longestStreak: number; // days
  lastReadDate: Date;
  totalBooksRead: number;
  totalPagesRead: number;
  totalReadingTime: number; // in minutes
}