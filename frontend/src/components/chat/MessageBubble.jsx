import { motion } from 'framer-motion';

const formatTime = (timestamp) => {
  try {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', hour12: false
    });
  } catch { return ''; }
};

const parseLine = (line, idx) => {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span key={idx}>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i}>{part.slice(2, -2)}</strong>
          : part
      )}
    </span>
  );
};

const renderContent = (content, isUser) => {
  if (isUser) return <p className="whitespace-pre-wrap">{content}</p>;

  const lines = content.split('\n');
  const elements = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-1 my-1">
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      listItems.push(<li key={idx} className="text-sm leading-relaxed">{parseLine(trimmed.substring(2).trim(), idx)}</li>);
    } else {
      flushList();
      if (trimmed) elements.push(<p key={idx} className="text-sm leading-relaxed">{parseLine(trimmed, idx)}</p>);
    }
  });

  flushList();
  return <div className="space-y-1.5">{elements}</div>;
};

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ x: isUser ? 30 : -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 mb-1 bg-usek-gold/10 dark:bg-usek-gold/10 border border-usek-gold/20"
        >
          🎓
        </div>
      )}

      <div className={`flex flex-col gap-1 max-w-[75%] lg:max-w-[65%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 ${
            isUser
              ? 'bg-usek-gold text-slate-950 rounded-bl-lg rounded-tl-lg rounded-tr-lg'
              : 'bg-white dark:bg-[rgba(255,255,255,0.04)] text-gray-900 dark:text-white/90 border border-gray-200 dark:border-white/10 rounded-br-lg rounded-tl-lg rounded-tr-lg border-l-4 border-l-usek-gold/50'
          }`}
        >
          {renderContent(message.content, isUser)}
        </div>
        <span className="text-[11px] px-1 text-gray-600 dark:text-white/40">
          {formatTime(message.timestamp)}
        </span>
      </div>

      {isUser && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mb-1 bg-usek-gold/15 border border-usek-gold/30 text-usek-gold"
        >
          You
        </div>
      )}
    </motion.div>
  );
}