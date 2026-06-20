import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { ChatContext as ChatCtx, ChatMessage, ChatSurface } from '../types/chat';
import { getGreeting } from '../services/chatEngine';
import { sendChatMessage } from '../services/chatService';

const STORAGE_KEY = 'drms_chat_history';

interface ChatContextType {
  isOpen: boolean;
  isLoading: boolean;
  messages: ChatMessage[];
  chatContext: ChatCtx;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
  sendMessage: (text: string) => Promise<void>;
  clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

function resolveSurface(pathname: string, isAuthenticated: boolean, role?: string): ChatSurface {
  if (!isAuthenticated) {
    if (pathname === '/login') return 'guest-login';
    if (pathname === '/register') return 'guest-register';
    return 'guest-home';
  }
  if (role === 'super-admin') return 'super-admin';
  if (role === 'disaster-response-manager') return 'disaster-response-manager';
  if (role === 'relief-operations-officer') return 'relief-operations-officer';
  if (role === 'beneficiary') return 'beneficiary';
  return 'guest-home';
}

function loadHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(messages: ChatMessage[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-50)));
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(loadHistory);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const chatContext: ChatCtx = {
    surface: resolveSurface(location.pathname, isAuthenticated, user?.role),
    pathname: location.pathname,
    userRole: user?.role,
    userName: user?.name,
    userEmail: user?.email,
  };

  useEffect(() => {
    saveHistory(messages);
  }, [messages]);

  const openChat = useCallback(() => setIsOpen(true), []);
  const closeChat = useCallback(() => setIsOpen(false), []);
  const toggleChat = useCallback(() => setIsOpen((o) => !o), []);

  const clearHistory = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: Date.now(),
    };

    let historyForApi: ChatMessage[] = [];
    setMessages((prev) => {
      historyForApi = [...prev, userMsg];
      return historyForApi;
    });
    setIsLoading(true);

    try {
      const response = await sendChatMessage(trimmed, chatContext, historyForApi);
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: Date.now(),
        source: response.source,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.',
          timestamp: Date.now(),
          source: 'system',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, chatContext]);

  return (
    <ChatContext.Provider
      value={{ isOpen, isLoading, messages, chatContext, openChat, closeChat, toggleChat, sendMessage, clearHistory }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}

export { getGreeting };
