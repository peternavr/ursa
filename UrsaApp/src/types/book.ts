export interface Book {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  coverImage?: string;
  totalPages: number;
  ageRange: {
    min: number;
    max: number;
  };
  genre: BookGenre;
  language: string;
  description?: string;
  isFavorite: boolean;
  addedAt: Date;
  lastReadAt?: Date;
}

export type BookGenre = 
  | 'adventure'
  | 'fantasy'
  | 'educational'
  | 'bedtime'
  | 'animals'
  | 'fairy-tale'
  | 'science'
  | 'poetry'
  | 'other';

export interface NFCTag {
  id: string;
  tagId: string;
  bookId: string;
  mappedAt: Date;
  mappedBy: string; // parent ID
  label?: string;
}

export interface BookLibrary {
  books: Book[];
  nfcMappings: NFCTag[];
  recentBooks: string[]; // book IDs
  favoriteBooks: string[]; // book IDs
}

export interface BookSearchResult {
  googleBooksId?: string;
  title: string;
  author: string;
  thumbnail?: string;
  publishedDate?: string;
  description?: string;
}