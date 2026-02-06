
export type Role = 'OWNER' | 'CREATOR' | 'READER' | 'GUEST' | 'INFLUENCER';
export type WorkerRole = 'AUTHOR' | 'ARTIST' | 'MERCH_PRODUCER' | 'ANIMATOR' | 'EDITOR' | 'INFLUENCER';
export type CreatorRank = 'BASIC' | 'STANDARD' | 'NORMAL' | 'TOP_CREATOR';
export type EditorSector = 'AUTHORS' | 'ARTISTS' | 'ANIMATORS' | 'FRANCHISE';

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
}

export interface Collaborator {
  userId: string;
  username: string;
  role: 'CO-AUTHOR' | 'EDITOR';
  status: 'ACTIVE' | 'PENDING';
}

export interface User {
  id: string;
  username: string;
  role: Role;
  credits: number;
  email?: string;
  phone?: string;
  authProvider?: 'GOOGLE' | 'PHONE' | 'EMAIL';
  workerRole?: WorkerRole;
  isExclusive?: boolean;
  earnings?: number;
  allowance?: number;
  rank?: CreatorRank;
  views?: number;
  nationality?: string;
  idNumber?: string;
  paymentMethod?: string;
  completedWorks?: number;
  sponsorshipEligible?: boolean;
  editorSector?: EditorSector;
  isChiefEditor?: boolean;
  points?: number;
  preferredContent?: 'BOOKS' | 'MANHWAS' | 'BOTH';
  favoriteGenres?: string[];
  isOwner?: boolean;
  referralCode?: string;
  referredBy?: string;
  referralCount?: number;
  wishlist?: string[]; // IDs of books
  likedChapters?: string[]; // IDs of chapters
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  content: string;
  status: 'DRAFT' | 'UNDER_REVIEW' | 'PUBLISHED' | 'REJECTED';
  editorFeedback?: string;
  likes?: number;
  comments?: Comment[];
}

export interface Book {
  id: string;
  title: string;
  genre: string;
  tags: string[];
  ageRank: 'G' | 'PG-13' | 'R' | '18+';
  synopsis: string;
  coverUrl: string;
  authorId: string;
  chapters: Chapter[];
  contractStatus: 'NONE' | 'PENDING' | 'ACCEPTED' | 'REJECTED';
  manuscriptFile?: { name: string; type: string; url: string };
  isOwnerUpload?: boolean;
  views?: number;
  likes?: number;
  timestamp: number;
  collaborators?: Collaborator[];
}

export interface AssignedScript {
  id: string;
  title: string;
  genre: string;
  synopsis: string;
  authorName: string;
  chaptersReady: number;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
}

export interface AssignedTask {
  id: string;
  projectName: string;
  taskDescription: string;
  deadline: string;
  targetChapter: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface Asset {
  id: string;
  title: string;
  type: 'MANHWA_PAGE' | 'TRAILER' | 'MERCH_DESIGN';
  status: 'DRAFT' | 'UNDER_REVIEW' | 'PUBLISHED' | 'REJECTED';
  previewUrl: string;
  revenueGenerated?: number;
  file?: { name: string; size: number };
}

export interface InspirationPrompt {
  genre: string;
  title: string;
  imageUrl: string;
  tags: string[];
  storylines: string[];
}

export interface Klub {
  id: string;
  name: string;
  description: string;
  members: number;
  icon: string;
}

export enum AppView {
  WELCOME = 'WELCOME',
  AUTH_GATE = 'AUTH_GATE',
  AUTH_VERIFY = 'AUTH_VERIFY',
  REFERRAL_STEP = 'REFERRAL_STEP',
  READER_PREFERENCES = 'READER_PREFERENCES',
  DISCOVER = 'DISCOVER',
  KLUBS = 'KLUBS',
  FRANCHISE = 'FRANCHISE',
  BENEFITS_CATALOG = 'BENEFITS_CATALOG',
  MANUAL = 'MANUAL',
  WORKER_ONBOARDING = 'WORKER_ONBOARDING',
  CREATOR_CENTER = 'CREATOR_CENTER',
  EDITOR_PANEL = 'EDITOR_PANEL',
  START_WRITING = 'START_WRITING',
  MANUSCRIPT_EDITOR = 'MANUSCRIPT_EDITOR',
  CONTRACT_APPLICATION = 'CONTRACT_APPLICATION',
  ARTIST_CANVAS = 'ARTIST_CANVAS',
  ANIMATOR_UPLOAD = 'ANIMATOR_UPLOAD',
  OWNER_PANEL = 'OWNER_PANEL',
  INFLUENCER_DASHBOARD = 'INFLUENCER_DASHBOARD',
  VIEWER = 'VIEWER'
}

export interface Character {
  name: string;
  description: string;
  visualTraits: string;
}

export interface Panel {
  id: string;
  description: string;
  visualPrompt: string;
  dialogue?: string;
  narrative?: string;
  imageUrl?: string;
  isGenerating?: boolean;
}

export interface StoryAnalysis {
  title: string;
  summary: string;
  characters: Character[];
  panels: Panel[];
}
