export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  quickReplies?: string[]; // optional follow-up suggestions
}

export interface QuickAction {
  label: string;
  query: string;
}
