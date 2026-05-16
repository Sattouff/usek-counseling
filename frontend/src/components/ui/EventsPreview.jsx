import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { USEK_EVENTS } from '../../data/eventsData.js';

const monthMap = {
  '01': 'JAN',
  '02': 'FEB',
  '03': 'MAR',
  '04': 'APR',
  '05': 'MAY',
  '06': 'JUN',
  '07': 'JUL',
  '08': 'AUG',
  '09': 'SEP',
  '10': 'OCT',
  '11': 'NOV',
  '12': 'DEC'
};

function getCategoryStyle(category) {
  switch (category) {
    case 'Career':
      return {
        background: 'rgba(59,130,246,0.15)',
        color: '#60a5fa',
        border: '1px solid rgba(59,130,246,0.3)'
      };
    case 'Social':
      return {
        background: 'rgba(168,85,247,0.15)',
        color: '#c084fc',
        border: '1px solid rgba(168,85,247,0.3)'
      };
    case 'Academic':
    default:
      return {
        background: 'rgba(201,168,76,0.15)',
        color: '#c9a84c',
        border: '1px solid rgba(201,168,76,0.3)'
      };
  }
}

function getMonth(dateStr) {
  if (!dateStr) return '';

  const [, month] = String(dateStr).split('-');
  return monthMap[month] || '';
}

function getDay(dateStr) {
  if (!dateStr) return '';

  const [, , day] = String(dateStr).split('-');
  return day ? String(Number(day)) : '';
}



export default function EventsPreview() {
  const navigate = useNavigate();
  const events = USEK_EVENTS.slice(0, 3);

  return (
    <div
      className="w-full max-w-3xl mx-auto rounded-[24px] border border-slate-200 bg-white/85 p-8 text-slate-900 shadow-sm dark:border-white/7 dark:bg-[rgba(255,255,255,0.03)] dark:text-white dark:shadow-none"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center">
          <Calendar className="h-5 w-5 text-usek-gold" />
          <span className="ml-2 text-lg font-bold text-slate-900 dark:text-white">Upcoming Events</span>
        </div>

        <div className="rounded-full border border-usek-gold/20 bg-[rgba(201,168,76,0.08)] px-3 py-1 text-xs font-semibold text-usek-gold/60">
          {events.length} events
        </div>
      </div>

      <div>
        {events.map((event, index) => (
          <motion.div
            key={event.id ?? `${event.title ?? 'event'}-${event.event_date ?? index}`}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className={`group flex items-center gap-4 py-4 transition-all duration-200 hover:border-l-[3px] hover:border-l-[rgba(201,168,76,0.5)] hover:bg-[rgba(201,168,76,0.04)] ${
              index !== events.length - 1 ? 'border-b border-slate-200 dark:border-white/6' : ''
            }`}
          >
            <div
              className="flex-shrink-0 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[rgba(201,168,76,0.12)] px-1 py-2 text-center dark:bg-[rgba(201,168,76,0.08)]"
              style={{ width: 52 }}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#c9a84c]">
                {getMonth(event.event_date)}
              </div>
              <div className="mt-0.5 text-2xl font-bold leading-none text-slate-900 dark:text-white">
                {getDay(event.event_date)}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="mb-1 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                {event.title || 'Untitled Event'}
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase"
                  style={getCategoryStyle(event.category)}
                >
                  {event.category || 'Academic'}
                </span>

                {event.location ? (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-slate-500 dark:text-white/30" />
                    <span className="text-xs text-slate-500 dark:text-white/40">{event.location}</span>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => navigate('/events')}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[rgba(201,168,76,0.4)] bg-transparent py-3 text-sm font-semibold text-[#c9a84c] transition-all duration-200 hover:bg-[rgba(201,168,76,0.1)]"
      >
        View All Events
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}