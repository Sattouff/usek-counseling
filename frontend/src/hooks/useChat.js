import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { sendMessage as sendMessageApi } from '../services/api.js';

export const useChat = () => {
  // Initialize sessionId from localStorage or create new one
  const getSessionId = () => {
    let sessionId = localStorage.getItem('usek_session_id');
    if (!sessionId) {
      sessionId = uuidv4();
      localStorage.setItem('usek_session_id', sessionId);
    }
    return sessionId;
  };

  const [sessionId] = useState(getSessionId());
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendUserMessage = useCallback(
    async (text) => {
      // Validate input
      if (!text || text.trim().length === 0 || isLoading) {
        return;
      }

      // Add user message immediately
      const userMessageId = uuidv4();
      setMessages((prev) => [
        ...prev,
        {
          id: userMessageId,
          role: 'user',
          content: text.trim(),
          timestamp: new Date().toISOString()
        }
      ]);

      setIsLoading(true);
      setError(null);

      try {
        // Send message to API
        const response = await sendMessageApi(text, sessionId);

        // Add assistant message
        const assistantMessageId = uuidv4();
        setMessages((prev) => [
          ...prev,
          {
            id: assistantMessageId,
            role: 'assistant',
            content: response.reply,
            timestamp: response.timestamp
          }
        ]);
      } catch (err) {
        // Set error and add fallback assistant message
        const errorMessage = err.message || 'Something went wrong';
        setError(errorMessage);

        const fallbackMessageId = uuidv4();
        setMessages((prev) => [
          ...prev,
          {
            id: fallbackMessageId,
            role: 'assistant',
            content: "I'm sorry, I'm having trouble connecting right now. Please try again or contact the university directly.",
            timestamp: new Date().toISOString()
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId, isLoading]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendUserMessage,
    clearChat,
    sessionId
  };
};
