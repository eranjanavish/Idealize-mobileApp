import { useState, useCallback } from 'react';
import { ChatMessage } from '../types';
import { aiApi } from '../api/aiApi';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `Hello! 👋 I'm **GovAI**, your digital government services assistant.\n\nI can help you with:\n• 🔍 Finding the right government service\n• 📋 Document checklists for applications\n• 📊 Tracking your application status\n• 📅 Booking appointments\n• ❓ Answering FAQs about procedures\n\nWhat can I help you with today?`,
  timestamp: new Date(),
  quickReplies: ['Apply for Birth Certificate', 'Renew Passport', 'Track my application', 'What documents do I need?'],
};

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const { response, quickReplies } = await aiApi.sendMessage(content, messages);

      const assistantMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        quickReplies,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again in a moment. 🙏",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
    setIsTyping(false);
  }, []);

  return { messages, isTyping, sendMessage, clearChat };
};
