// Re-export all types for convenient importing
export * from './user';
export * from './book';
export * from './session';
export * from './question';
export * from './navigation';

// Common app-wide types
export interface AppState {
  isLoading: boolean;
  error: string | null;
  isOnboarded: boolean;
  isDemoMode: boolean;
}

export interface NFCCapability {
  isSupported: boolean;
  isEnabled: boolean;
  hasPermission: boolean;
}

export interface VoiceCapability {
  isSupported: boolean;
  hasPermission: boolean;
  selectedVoiceId?: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto';
  notifications: {
    dailyReminder: boolean;
    streakReminder: boolean;
    sessionComplete: boolean;
  };
  privacy: {
    analyticsEnabled: boolean;
    crashReportingEnabled: boolean;
  };
  audio: {
    narrationSpeed: number; // 0.5 to 2.0
    soundEffects: boolean;
    backgroundMusic: boolean;
  };
}

export interface MockDataConfig {
  useMockNFC: boolean;
  useMockVoice: boolean;
  useMockBackend: boolean;
  mockDelay: number; // milliseconds
}

// Error types
export class AppError extends Error {
  code: string;
  details?: any;

  constructor(message: string, code: string, details?: any) {
    super(message);
    this.code = code;
    this.details = details;
    this.name = 'AppError';
  }
}

export enum ErrorCode {
  NFC_NOT_SUPPORTED = 'NFC_NOT_SUPPORTED',
  NFC_DISABLED = 'NFC_DISABLED',
  NFC_READ_ERROR = 'NFC_READ_ERROR',
  VOICE_NOT_SUPPORTED = 'VOICE_NOT_SUPPORTED',
  VOICE_PERMISSION_DENIED = 'VOICE_PERMISSION_DENIED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  AUTH_ERROR = 'AUTH_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}