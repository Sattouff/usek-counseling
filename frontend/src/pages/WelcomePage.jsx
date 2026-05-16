import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, Phone, HelpCircle, ArrowRight } from 'lucide-react';
import Logo from '../components/ui/Logo';
import EventsPreview from '../components/ui/EventsPreview';

const FEATURES = [
  { icon: BookOpen,   title: 'Courses & Programs', desc: 'Degrees, courses, curricula'     },
  { icon: Calendar,   title: 'Events & Activities', desc: 'Upcoming USEK happenings'        },
  { icon: Phone,      title: 'Contact Directory',   desc: 'Reach any department instantly'  },
  { icon: HelpCircle, title: 'University FAQs',     desc: 'Quick answers, no waiting'       },
];

const container = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
};

const item = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
};

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full overflow-y-auto overflow-x-hidden relative bg-white dark:bg-[#0a0a0a]"
    >
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,168,76,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-8">
        <motion.div
          className="w-full max-w-4xl flex flex-col items-center text-center"
          variants={container}
          initial="hidden"
          animate="visible"
        >


          <motion.div variants={item} className="mb-4">
            <Logo size="lg" />
          </motion.div>


          <motion.div variants={item} className="mb-3">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full bg-usek-gold/8 border border-usek-gold/20 text-usek-gold"
            >
              AI-Powered University Assistant
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-gray-900 dark:text-white"
          >
            Ask anything
            <br />
            <span className="text-usek-gold">about USEK.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-sm md:text-base max-w-lg mb-6 leading-relaxed text-gray-700 dark:text-white/50"
          >
            Courses, prerequisites, events, contacts — get instant answers
            without navigating endless pages.
          </motion.p>

          <motion.div
            variants={item}
            className="grid grid-cols-2 md:grid-cols-4 gap-2 w-full mb-6"
          >
            {FEATURES.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-start gap-2 p-3 rounded-xl text-left bg-gray-50 dark:bg-[rgba(255,255,255,0.04)] border border-gray-200 dark:border-white/10"
              >
                <Icon className="w-4 h-4 text-usek-gold" />
                <div>
                  <p className="text-xs font-semibold text-gray-900 dark:text-white mb-0.5">{title}</p>
                  <p className="text-xs text-gray-700 dark:text-white/60">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={item} className="w-full flex justify-center mt-8 mb-4">
            <EventsPreview />
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-center gap-4\">
            <motion.button
              onClick={() => navigate('/chat')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 font-semibold text-base px-10 py-4 rounded-full transition-all duration-200 bg-usek-gold text-slate-950 hover:shadow-lg"
              style={{
                boxShadow: '0 0 0 1px rgba(201,168,76,0.3), 0 20px 60px rgba(201,168,76,0.2)',
              }}
            >
              Start Chatting
              <ArrowRight className="w-4 h-4" />
            </motion.button>

          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}