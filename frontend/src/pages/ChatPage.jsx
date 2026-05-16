import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/ui/Logo';
import ChatWindow from '../components/chat/ChatWindow';

export default function ChatPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white dark:bg-[#0a0a0a]">
      <header
        className="flex-shrink-0 z-50 px-6 py-4 bg-white/85 dark:bg-[rgba(10,10,10,0.85)] border-b border-gray-200 dark:border-white/7 backdrop-blur-md"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg transition-colors text-gray-700 dark:text-white/75 hover:text-usek-gold dark:hover:text-usek-gold hover:bg-gray-100 dark:hover:bg-white/5"
              aria-label="Back to welcome page"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <Logo size="sm" />
          </div>
          <div className="text-center">
            <h1 className="text-base font-semibold text-gray-900 dark:text-white/95 tracking-wide">
              Student Counseling Assistant
            </h1>
            <p className="text-xs text-usek-gold">USEK AI Assistant</p>
          </div>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden">
        <ChatWindow />
      </main>

    </div>
  );
}