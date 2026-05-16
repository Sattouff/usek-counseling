import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, MapPin, CalendarX, X, CalendarPlus, Tag } from 'lucide-react';
import { USEK_EVENTS } from '../data/eventsData.js';
import Logo from '../components/ui/Logo';

const CATEGORIES = ['All', 'Academic', 'Career', 'Sports', 'Music', 'Cinema', 'Competition', 'Social'];

const getCategoryStyle = (category) => {
  const styles = {
    Academic:    { background:'rgba(201,168,76,0.15)',  color:'#c9a84c', border:'1px solid rgba(201,168,76,0.3)'  },
    Career:      { background:'rgba(59,130,246,0.15)',  color:'#60a5fa', border:'1px solid rgba(59,130,246,0.3)'  },
    Sports:      { background:'rgba(34,197,94,0.15)',   color:'#4ade80', border:'1px solid rgba(34,197,94,0.3)'   },
    Music:       { background:'rgba(244,114,182,0.15)', color:'#f472b6', border:'1px solid rgba(244,114,182,0.3)' },
    Cinema:      { background:'rgba(251,146,60,0.15)',  color:'#fb923c', border:'1px solid rgba(251,146,60,0.3)'  },
    Competition: { background:'rgba(168,85,247,0.15)',  color:'#c084fc', border:'1px solid rgba(168,85,247,0.3)'  },
    Social:      { background:'rgba(20,184,166,0.15)',  color:'#2dd4bf', border:'1px solid rgba(20,184,166,0.3)'  },
  };
  return styles[category] || styles.Academic;
};

const formatDate = (dateStr) => new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
const getMonth = (dateStr) => new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month:'short' }).toUpperCase();
const getDay = (dateStr) => new Date(dateStr + 'T00:00:00').getDate();

export default function EventsPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const filteredEvents = activeFilter === 'All'
    ? USEK_EVENTS
    : USEK_EVENTS.filter(e => e.category === activeFilter);

  useEffect(() => {
    document.body.style.overflow = selectedEvent ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedEvent]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0a0a] dark:text-white">
      <header className="px-6 py-4 bg-white/90 dark:bg-[rgba(10,10,10,0.85)] border-b border-slate-200 dark:border-white/7 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button type="button" onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-slate-700 hover:text-usek-gold dark:text-white/75">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <span className="text-slate-900 dark:text-white font-semibold text-lg">Upcoming Events</span>

          <Logo size="sm" />
        </div>
      </header>

      <section className="text-center py-14 px-6">
        <div className="inline-flex items-center rounded-full border border-usek-gold/30 bg-[rgba(201,168,76,0.08)] px-4 py-1.5 text-xs font-semibold tracking-widest text-usek-gold mx-auto">USEK EVENTS</div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-5 mb-4">What's Happening<br/>at USEK</h1>
        <p className="text-base text-slate-600 dark:text-white/40 max-w-lg mx-auto">Stay up to date with the latest events, deadlines, and activities at USEK.</p>
        <div className="mt-6 inline-flex items-center rounded-full border border-usek-gold/30 bg-[rgba(201,168,76,0.08)] px-4 py-2 text-sm font-medium text-usek-gold">{filteredEvents.length} of {USEK_EVENTS.length} Events</div>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-3 px-6 max-w-7xl mx-auto mb-6" style={{ scrollbarWidth: 'none' }}>
        {CATEGORIES.map(cat => {
          const active = activeFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-200"
              style={active ? { background: '#c9a84c', color: '#0a0a0a', fontWeight: 700, border: '1px solid #c9a84c' } : { background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', color: isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.08)' }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = 'rgba(201,168,76,0.35)'; if (!active) e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'; e.currentTarget.style.color = isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)'; } }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <main className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredEvents.length === 0 ? (
              <motion.div key="empty" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="flex flex-col items-center py-12">
                <CalendarX className="w-14 h-14 text-usek-gold" />
                <h3 className="text-slate-900 dark:text-white text-xl font-semibold mt-4">No {activeFilter} events</h3>
                <p className="text-slate-600 dark:text-white/40 text-sm mt-2">Try a different category.</p>
                <button onClick={() => setActiveFilter('All')} className="mt-4 rounded-full border border-usek-gold/30 bg-transparent px-4 py-2 text-usek-gold">Show All</button>
              </motion.div>
            ) : (
              <motion.div key="grid" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity:0, y:20 }}
                    animate={{ opacity:1, y:0 }}
                    exit={{ opacity:0, y:-10 }}
                    transition={{ duration:0.3, delay: index * 0.05 }}
                    whileHover={{ scale:1.02, transition:{ duration:0.2 } }}
                    onClick={() => setSelectedEvent(event)}
                    style={{ background: isDark ? 'rgba(20,20,20,0.7)' : 'rgba(255,255,255,0.9)', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}
                    className="cursor-pointer rounded-2xl p-6 transition-colors ease-in-out"
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.35)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(201,168,76,0.08)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={getCategoryStyle(event.category)} className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                      {event.category}
                    </div>

                    <h4 className="text-slate-900 dark:text-white text-lg font-bold mt-3 mb-3 leading-snug">{event.title}</h4>

                    <div className="flex items-center gap-4 text-sm text-slate-700 dark:text-white/60">
                      <div className="flex items-center gap-1"><Calendar className="w-4 h-4 text-usek-gold" /> <span>{formatDate(event.event_date)}</span></div>
                      {event.event_time ? <div className="flex items-center gap-1"><Clock className="w-4 h-4 text-usek-gold" /> <span>{event.event_time}</span></div> : null}
                    </div>

                    {event.location ? (
                      <div className="flex items-center gap-1.5 mt-2 text-sm text-slate-600 dark:text-white/40">
                        <MapPin className="w-4 h-4 text-usek-gold" /> <span>{event.location}</span>
                      </div>
                    ) : null}

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70" style={{ overflow:'hidden', display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical' }}>{event.description}</p>

                    <div className="mt-4 text-sm font-medium text-usek-gold">View Details →</div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }} onClick={() => setSelectedEvent(null)}>
            <motion.div onClick={e => e.stopPropagation()} initial={{ opacity:0, scale:0.92, y:24 }} animate={{ opacity:1, scale:1, y:0 }} exit={{ opacity:0, scale:0.92, y:24 }} transition={{ duration:0.25 }} className="w-full max-w-lg" style={{ position:'relative' }}>
              <div className="bg-white dark:bg-[#111111] border border-slate-200 dark:border-[rgba(201,168,76,0.25)] rounded-2xl p-9 max-h-[85vh] overflow-y-auto">
                <button onClick={() => setSelectedEvent(null)} className="absolute top-4 right-4 p-2 rounded-lg text-slate-700 dark:text-[#c9a84c] hover:bg-slate-100 dark:hover:bg-white/5 dark:hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>

                <div style={getCategoryStyle(selectedEvent.category)} className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">{selectedEvent.category}</div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-3 mb-5">{selectedEvent.title}</h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-xl p-4 bg-white/90 border border-slate-200 dark:bg-[rgba(255,255,255,0.04)] dark:border-white/10">
                    <div className="text-xs text-slate-600 dark:text-white/40 uppercase tracking-wider mb-1.5">Date</div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2"><Calendar className="w-4 h-4 text-usek-gold" /> {formatDate(selectedEvent.event_date)}</div>
                  </div>
                  <div className="rounded-xl p-4 bg-white/90 border border-slate-200 dark:bg-[rgba(255,255,255,0.04)] dark:border-white/10">
                    <div className="text-xs text-slate-600 dark:text-white/40 uppercase tracking-wider mb-1.5">Time</div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2"><Clock className="w-4 h-4 text-usek-gold" /> {selectedEvent.event_time || 'TBA'}</div>
                  </div>
                  <div className="rounded-xl p-4 bg-white/90 border border-slate-200 dark:bg-[rgba(255,255,255,0.04)] dark:border-white/10">
                    <div className="text-xs text-slate-600 dark:text-white/40 uppercase tracking-wider mb-1.5">Location</div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2"><MapPin className="w-4 h-4 text-usek-gold" /> {selectedEvent.location || 'TBA'}</div>
                  </div>
                  <div className="rounded-xl p-4 bg-white/90 border border-slate-200 dark:bg-[rgba(255,255,255,0.04)] dark:border-white/10">
                    <div className="text-xs text-slate-600 dark:text-white/40 uppercase tracking-wider mb-1.5">Category</div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white flex items-center gap-2"><Tag className="w-4 h-4 text-usek-gold" /> {selectedEvent.category}</div>
                  </div>
                </div>

                <div className="h-px bg-slate-200 dark:bg-[rgba(255,255,255,0.07)] my-2" />

                <div className="text-xs text-slate-600 dark:text-white/40 uppercase tracking-wider mb-2">About This Event</div>
                <p className="text-sm text-slate-700 dark:text-white/70 leading-relaxed">{selectedEvent.description}</p>

                <div className="mt-6 flex gap-3">
                  <button onClick={() => {
                    const sd = selectedEvent.event_date.replace(/-/g,'');
                    const st = (selectedEvent.event_time || '09:00').replace(':','') + '00';
                    const dates = `${sd}T${st}Z`;
                    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(selectedEvent.title)}&dates=${dates}&details=${encodeURIComponent(selectedEvent.description||'')}&location=${encodeURIComponent(selectedEvent.location||'')}`;
                    window.open(url, '_blank');
                  }} className="rounded-xl px-5 py-2.5 text-sm font-semibold flex items-center gap-2 border border-[rgba(201,168,76,0.4)] text-[#c9a84c] bg-transparent hover:bg-[rgba(201,168,76,0.08)]">
                    <CalendarPlus className="w-4 h-4" /> Add to Calendar
                  </button>

                  <button onClick={() => setSelectedEvent(null)} className="rounded-xl px-5 py-2.5 text-sm font-semibold bg-slate-100 dark:bg-[rgba(255,255,255,0.04)] text-slate-900 dark:text-white dark:border dark:border-white/10 hover:dark:bg-white/8">Close</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
