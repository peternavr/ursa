import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AppState,
  AuthState,
  ParentProfile,
  ChildProfile,
  BookLibrary,
  NFCCapability,
  VoiceCapability,
  AppSettings,
} from '@/types';

interface AppContextType {
  appState: AppState;
  authState: AuthState;
  bookLibrary: BookLibrary;
  nfcCapability: NFCCapability;
  voiceCapability: VoiceCapability;
  settings: AppSettings;
  
  // Actions
  setOnboarded: (value: boolean) => void;
  setCurrentUser: (user: ParentProfile | null) => void;
  setActiveChild: (child: ChildProfile | null) => void;
  setUrsaMode: (enabled: boolean) => void;
  updateBookLibrary: (library: BookLibrary) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

const defaultAppState: AppState = {
  isLoading: true,
  error: null,
  isOnboarded: false,
  isDemoMode: false,
};

const defaultAuthState: AuthState = {
  isAuthenticated: false,
  currentUser: null,
  activeChild: null,
  isUrsaMode: false,
};

const defaultBookLibrary: BookLibrary = {
  books: [],
  nfcMappings: [],
  recentBooks: [],
  favoriteBooks: [],
};

const defaultNFCCapability: NFCCapability = {
  isSupported: false,
  isEnabled: false,
  hasPermission: false,
};

const defaultVoiceCapability: VoiceCapability = {
  isSupported: false,
  hasPermission: false,
};

const defaultSettings: AppSettings = {
  theme: 'light',
  notifications: {
    dailyReminder: true,
    streakReminder: true,
    sessionComplete: true,
  },
  privacy: {
    analyticsEnabled: false,
    crashReportingEnabled: false,
  },
  audio: {
    narrationSpeed: 1.0,
    soundEffects: true,
    backgroundMusic: false,
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [appState, setAppState] = useState<AppState>(defaultAppState);
  const [authState, setAuthState] = useState<AuthState>(defaultAuthState);
  const [bookLibrary, setBookLibrary] = useState<BookLibrary>(defaultBookLibrary);
  const [nfcCapability, setNfcCapability] = useState<NFCCapability>(defaultNFCCapability);
  const [voiceCapability, setVoiceCapability] = useState<VoiceCapability>(defaultVoiceCapability);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  // Load persisted data on mount
  useEffect(() => {
    loadPersistedData();
  }, []);

  const loadPersistedData = async () => {
    try {
      const [
        onboarded,
        user,
        library,
        appSettings,
      ] = await Promise.all([
        AsyncStorage.getItem('isOnboarded'),
        AsyncStorage.getItem('currentUser'),
        AsyncStorage.getItem('bookLibrary'),
        AsyncStorage.getItem('settings'),
      ]);

      setAppState(prev => ({
        ...prev,
        isOnboarded: onboarded === 'true',
        isLoading: false,
      }));

      if (user) {
        setAuthState(prev => ({
          ...prev,
          isAuthenticated: true,
          currentUser: JSON.parse(user),
        }));
      }

      if (library) {
        setBookLibrary(JSON.parse(library));
      }

      if (appSettings) {
        setSettings(JSON.parse(appSettings));
      }
    } catch (error) {
      console.error('Error loading persisted data:', error);
      setAppState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const setOnboarded = async (value: boolean) => {
    await AsyncStorage.setItem('isOnboarded', value.toString());
    setAppState(prev => ({ ...prev, isOnboarded: value }));
  };

  const setCurrentUser = async (user: ParentProfile | null) => {
    if (user) {
      await AsyncStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      await AsyncStorage.removeItem('currentUser');
    }
    setAuthState(prev => ({
      ...prev,
      isAuthenticated: !!user,
      currentUser: user,
    }));
  };

  const setActiveChild = (child: ChildProfile | null) => {
    setAuthState(prev => ({ ...prev, activeChild: child }));
  };

  const setUrsaMode = (enabled: boolean) => {
    setAuthState(prev => ({ ...prev, isUrsaMode: enabled }));
  };

  const updateBookLibrary = async (library: BookLibrary) => {
    await AsyncStorage.setItem('bookLibrary', JSON.stringify(library));
    setBookLibrary(library);
  };

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    await AsyncStorage.setItem('settings', JSON.stringify(updated));
    setSettings(updated);
  };

  const value: AppContextType = {
    appState,
    authState,
    bookLibrary,
    nfcCapability,
    voiceCapability,
    settings,
    setOnboarded,
    setCurrentUser,
    setActiveChild,
    setUrsaMode,
    updateBookLibrary,
    updateSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;