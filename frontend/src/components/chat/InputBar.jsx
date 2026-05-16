import { useRef, useState, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InputBar({ onSend, isLoading }) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = Math.min(el.scrollHeight, 96) + 'px';
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !isLoading && message.length <= 1000) {
      onSend(message.trim());
      setMessage('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const charCount = message.length;
  const isOverLimit = charCount > 1000;
  const isNearLimit = charCount > 800;
  const canSend = message.trim().length > 0 && !isLoading && !isOverLimit;

  return (
    <div
      className="flex-shrink-0 px-4 py-3 border-t border-gray-200 dark:border-white/7 bg-white/90 dark:bg-[rgba(10,10,10,0.85)] backdrop-blur-md"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex gap-3 items-end">
          <div
            className="flex-1 relative rounded-2xl transition-all duration-200 border border-gray-300 dark:border-white/10 bg-gray-50 dark:bg-[rgba(255,255,255,0.04)]"
          >
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Ask about USEK programs, courses, events..."
              className="w-full px-4 py-3 pr-16 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/40 focus:outline-none resize-none disabled:cursor-not-allowed text-sm leading-relaxed"
              rows={1}
            />
            <div
              className={`absolute bottom-3 right-3 text-xs font-medium ${
                isOverLimit ? 'text-red-500' : isNearLimit ? 'text-orange-500' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {charCount}/1000
            </div>
          </div>

          <motion.button
            onClick={handleSend}
            disabled={!canSend}
            whileHover={canSend ? { scale: 1.05 } : {}}
            whileTap={canSend ? { scale: 0.95 } : {}}
            className="flex items-center justify-center flex-shrink-0 w-11 h-11 rounded-xl transition-all duration-200 bg-usek-gold text-slate-950 disabled:bg-gray-300 dark:disabled:bg-white/10 disabled:text-gray-500 dark:disabled:text-white/30"
            style={{
              cursor: canSend ? 'pointer' : 'not-allowed',
            }}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </motion.button>
        </div>


        <p className="text-[11px] mt-1.5 px-1 text-gray-500 dark:text-white/40">
          <kbd className="px-1 py-0.5 rounded text-[10px] bg-gray-200 dark:bg-white/10 text-gray-900 dark:text-white">Enter</kbd> to send ·{' '}
          <kbd className="px-1 py-0.5 rounded text-[10px] bg-gray-200 dark:bg-white/10 text-gray-900 dark:text-white">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}