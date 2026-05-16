import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 justify-start">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 bg-usek-gold/10 dark:bg-usek-gold/10 border border-usek-gold/20"
      >
        🎓
      </div>
      <div
        className="px-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-br-lg rounded-tl-lg rounded-tr-lg border-l-4 border-l-usek-gold/50"
      >
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-usek-gold"
              animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.16, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}