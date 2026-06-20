import type { UserRole } from './index';

export type ChatSurface =
  | 'guest-home'
  | 'guest-login'
  | 'guest-register'
  | 'super-admin'
  | 'disaster-response-manager'
  | 'relief-operations-officer'
  | 'beneficiary';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  source?: 'system' | 'knowledge' | 'wikipedia' | 'general' | 'live-data';
}

export interface QuickQuestion {
  id: string;
  label: string;
  prompt: string;
  category?: string;
}

export interface ChatContext {
  surface: ChatSurface;
  pathname: string;
  userRole?: UserRole;
  userName?: string;
  userEmail?: string;
}

export interface ChatResponse {
  content: string;
  source: ChatMessage['source'];
  confidence: number;
  suggestions?: string[];
}
