export interface Question {
  id: string;
  bookId: string;
  pageNumber: number;
  questionText: string;
  questionType: QuestionType;
  difficulty: QuestionDifficulty;
  ageRange: {
    min: number;
    max: number;
  };
  followUpPrompts?: string[];
  expectedResponseType: ResponseType;
  tags: string[];
}

export type QuestionType = 
  | 'who'
  | 'what'
  | 'where'
  | 'when'
  | 'why'
  | 'how'
  | 'emotion'
  | 'prediction'
  | 'comprehension'
  | 'vocabulary'
  | 'opinion';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export type ResponseType = 
  | 'open-ended'
  | 'yes-no'
  | 'multiple-choice'
  | 'emotion';

export interface QuestionBank {
  questions: Question[];
  bookId: string;
  totalQuestions: number;
  lastUpdated: Date;
}

export interface EncouragementPhrase {
  id: string;
  text: string;
  category: 'praise' | 'motivation' | 'completion' | 'streak';
  ageGroup: 'young' | 'middle' | 'older';
}

export const DEFAULT_ENCOURAGEMENTS: EncouragementPhrase[] = [
  {
    id: '1',
    text: 'Great job! You\'re doing amazing!',
    category: 'praise',
    ageGroup: 'young',
  },
  {
    id: '2',
    text: 'Excellent thinking! I love your answer!',
    category: 'praise',
    ageGroup: 'middle',
  },
  {
    id: '3',
    text: 'You\'re on a roll! Keep it up!',
    category: 'motivation',
    ageGroup: 'young',
  },
  {
    id: '4',
    text: 'Wow! You finished the whole book!',
    category: 'completion',
    ageGroup: 'young',
  },
  {
    id: '5',
    text: 'Amazing! That\'s 3 days in a row!',
    category: 'streak',
    ageGroup: 'middle',
  },
];