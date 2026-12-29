export interface GameOwnerInfo {
  name: string;
  ownerType: 'parag' | 'dharitri' | 'member' | 'other';
  note?: string;
}

export type ComplexityLevel = 'Easy' | 'Light-Medium' | 'Medium-Heavy' | 'Heavy';
export type GameVibe = 'Party' | 'Family' | 'Strategy' | 'Co-op' | 'Bluffing';

export interface BoardGame {
  id: string;
  name: string;
  owner: string;
  ownerType?: 'parag' | 'dharitri' | 'member' | 'other' | 'multiple';
  owners?: GameOwnerInfo[];
  ownerNote?: string;
  minPlayers?: number;
  maxPlayers?: number;
  playingTime?: number;
  minPlayTime?: number;
  maxPlayTime?: number;
  yearPublished?: number | string;
  image?: string;
  thumbnail?: string;
  bggId?: string;
  bggRating?: number;
  bggWeight?: number;
  complexity?: ComplexityLevel;
  vibes?: GameVibe[];
  categories?: string[];
  mechanics?: string[];
  description?: string;
  videoUrl?: string;
  source: 'bgg' | 'google-sheet' | 'custom';
  createdAt?: string;
}

export type OwnerFilter = 'all' | 'parag' | 'dharitri' | 'other';
export type PlayerCountFilter = 'all' | '1' | '2' | '3' | '4' | '5' | '6+';
export type DurationFilter = 'all' | 'short' | 'medium' | 'long';
export type ComplexityFilter = 'all' | ComplexityLevel;
export type VibeFilter = 'all' | GameVibe;
export type ViewMode = 'grid' | 'table';
export type SortOption = 'name-asc' | 'name-desc' | 'rating-desc' | 'playtime-asc' | 'players-asc' | 'year-desc';

export interface MeetupSession {
  id: string;
  date: string;
  time?: string;
  location: string;
  locationUrl?: string;
  host: string;
  description?: string;
  gamesPlayed?: string[];
  createdAt?: string;
}

export interface SyncStatus {
  bgg: 'idle' | 'loading' | 'success' | 'error';
  sheet: 'idle' | 'loading' | 'success' | 'error';
  lastSynced?: Date;
  bggCount?: number;
  sheetCount?: number;
  errorMessage?: string;
}

