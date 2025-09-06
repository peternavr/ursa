import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { Book } from './book';
import { ChildProfile } from './user';

export type RootStackParamList = {
  // Onboarding Stack
  Welcome: undefined;
  CreateAccount: undefined;
  GuestMode: undefined;
  COPPAGate: undefined;
  Terms: undefined;
  NFCSetup: undefined;
  VoiceSetup: undefined;
  FirstTagMapping: undefined;
  OnboardingComplete: undefined;

  // Parent Stack
  ParentDashboard: undefined;
  ChildProfiles: undefined;
  CreateChildProfile: undefined;
  EditChildProfile: { childId: string };
  BookLibrary: undefined;
  AddBook: { nfcTagId?: string };
  EditBook: { bookId: string };
  BookDetails: { bookId: string };
  NFCMapping: { bookId?: string };
  SessionHistory: { childId?: string };
  SessionDetails: { sessionId: string };
  ParentSettings: undefined;
  
  // Child Stack (Ursa Mode)
  UrsaMode: { childId: string };
  NFCScan: { childId: string };
  BookConfirmation: { book: Book; childId: string };
  ReadingSession: { 
    book: Book; 
    childId: string;
    sessionId: string;
  };
  SessionComplete: { 
    sessionId: string;
    pagesRead: number;
    questionsAnswered: number;
  };
  
  // Common
  PINLock: { mode: 'enter' | 'create' | 'verify' };
  Error: { message: string };
};

export type RootStackNavigationProp<T extends keyof RootStackParamList> = 
  StackNavigationProp<RootStackParamList, T>;

export type RootStackRouteProp<T extends keyof RootStackParamList> = 
  RouteProp<RootStackParamList, T>;

export interface NavigationProps<T extends keyof RootStackParamList> {
  navigation: RootStackNavigationProp<T>;
  route: RootStackRouteProp<T>;
}