import { useEffect, useRef, useState } from 'react';
import { Trash2, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '../../hooks/useChat';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import InputBar from './InputBar';
import SuggestedQuestions from './SuggestedQuestions';

export default function ChatWindow() {
  const { messages, isLoading, error, sendUserMessage, clearChat } = useChat();
  const messagesEndRef = useRef(null);
  const [dismissedErrors, setDismissedErrors] = useState(new Set());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      clearChat();
      setDismissedErrors(new Set());
    }
  };

  const handleDismissError = () => {
    if (error) setDismissedErrors((prev) => new Set([...prev, error]));
  };

  const showError = error && !dismissedErrors.has(error);
  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0a0a0a]">
      <div
        className="flex-shrink-0 px-4 py-2.5 flex items-center justify-between border-b border-gray-200 dark:border-white/7"
      >
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-usek-gold" />
          <span className="text-sm font-medium text-gray-600 dark:text-white/35">
            {hasMessages ? `${messages.length} message${messages.length !== 1 ? 's' : ''}` : 'New conversation'}
          </span>
        </div>
        <motion.button
          onClick={handleClearChat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors text-gray-600 dark:text-white/30 hover:text-red-500 dark:hover:text-red-400"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </motion.button>
      </div>

      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0 px-4 py-3 flex items-start justify-between gap-4 bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500"
          >
            <p className="text-sm text-red-700 dark:text-red-200">{error}</p>
            <button onClick={handleDismissError} className="text-red-600 dark:text-red-300">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto min-h-0 bg-white dark:bg-[#0a0a0a]">
        {!hasMessages ? (
          <div className="flex flex-col items-center justify-start h-full text-center px-4 pt-6 pb-6 overflow-y-auto bg-white dark:bg-[#0a0a0a]">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 bg-usek-gold/10 dark:bg-usek-gold/10 border border-usek-gold/20"
            >
              🎓
            </motion.div>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                How can I help you today?
              </h2>
              <p className="text-xs max-w-sm mx-auto mb-6 text-gray-600 dark:text-white/35">
                Ask me anything about USEK — programs, courses, prerequisites, events, contacts, and more.
              </p>
            </motion.div>
            <SuggestedQuestions onSelect={sendUserMessage} visible={!hasMessages} />
          </div>
        ) : (
          <div className="px-4 py-4 space-y-4 bg-white dark:bg-[#0a0a0a]">
            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </AnimatePresence>
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <InputBar onSend={sendUserMessage} isLoading={isLoading} />
    </div>
  );
}