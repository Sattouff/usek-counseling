const sizes = {
  sm: { crest: 32, usek: 'text-lg', sub: 'text-xs', gap: 'gap-2' },
  md: { crest: 44, usek: 'text-2xl', sub: 'text-sm', gap: 'gap-2' },
  lg: { crest: 64, usek: 'text-4xl', sub: 'text-base', gap: 'gap-3' }
};

export default function Logo({ size = 'md' }) {
  const s = sizes[size];

  return (
    <div className={`flex items-center ${s.gap}`}>
      {/* SVG Shield Crest */}
      <svg
        width={s.crest}
        height={s.crest}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shield shape */}
        <path
          d="M32 4L8 14V34C8 47 18 57 32 61C46 57 56 47 56 34V14L32 4Z"
          fill="#1e3a8a"
        />
        {/* Shield inner border */}
        <path
          d="M32 9L12 17.5V34C12 44.8 20.5 53.5 32 57C43.5 53.5 52 44.8 52 34V17.5L32 9Z"
          fill="none"
          stroke="#c9a84c"
          strokeWidth="1.5"
        />
        {/* Graduation cap top */}
        <rect x="20" y="22" width="24" height="3" rx="1" fill="#c9a84c" />
        {/* Cap board */}
        <polygon points="32,18 44,23 32,28 20,23" fill="#c9a84c" />
        {/* Tassel */}
        <line x1="44" y1="23" x2="44" y2="30" stroke="#c9a84c" strokeWidth="1.5" />
        <circle cx="44" cy="31" r="1.5" fill="#c9a84c" />
        {/* Book lines */}
        <rect x="24" y="30" width="16" height="10" rx="1" fill="none" stroke="#c9a84c" strokeWidth="1.2" />
        <line x1="32" y1="30" x2="32" y2="40" stroke="#c9a84c" strokeWidth="1.2" />
        <line x1="27" y1="33" x2="30" y2="33" stroke="#c9a84c" strokeWidth="0.8" />
        <line x1="27" y1="36" x2="30" y2="36" stroke="#c9a84c" strokeWidth="0.8" />
        <line x1="34" y1="33" x2="37" y2="33" stroke="#c9a84c" strokeWidth="0.8" />
        <line x1="34" y1="36" x2="37" y2="36" stroke="#c9a84c" strokeWidth="0.8" />
        {/* Bottom star accent */}
        <path
          d="M32 44 L33 47 L36 47 L34 49 L35 52 L32 50 L29 52 L30 49 L28 47 L31 47 Z"
          fill="#c9a84c"
          opacity="0.8"
        />
      </svg>

      {/* Text */}
      <div className="flex flex-col leading-tight">
        <span
          className={`${s.usek} font-bold text-usek-blue dark:text-white tracking-wider`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          USEK
        </span>
        <span
          className={`${s.sub} font-semibold text-usek-gold tracking-wide`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Student Counseling
        </span>
      </div>
    </div>
  );
}