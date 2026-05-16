import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTED_QUESTIONS = [
  'What programs does USEK offer?',
  'What are the CS course prerequisites?',
  'When is the next USEK event?',
  'How do I contact the Admissions office?',
  'What courses are in Year 1 of Computer Science?',
  'What scholarships are available?'
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  exit:    { opacity: 0, transition: { duration: 0.15 } }
};

const itemVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } }
};

export default function SuggestedQuestions({ onSelect, visible = true }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full max-w-2xl px-2"
        >
          <p
            className="text-xs font-semibold uppercase tracking-[0.18em] mb-4 text-center text-gray-500 dark:text-white/30"
          >
            Suggested Questions
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {SUGGESTED_QUESTIONS.map((question, idx) => (
              <motion.button
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(question)}
                className="text-left text-sm px-4 py-3 rounded-xl transition-all duration-150 border bg-gray-100 dark:bg-[rgba(255,255,255,0.04)] border-gray-200 dark:border-white/10 text-gray-700 dark:text-white/70 hover:bg-usek-gold/8 dark:hover:bg-usek-gold/20 hover:border-usek-gold/25 dark:hover:border-usek-gold/50 hover:text-usek-gold dark:hover:text-usek-gold"
              >
                {question}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}