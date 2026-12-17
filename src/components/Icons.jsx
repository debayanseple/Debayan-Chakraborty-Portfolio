export function BotanicalBranch({ className = '' }) {
  return (
    <svg className={`botanical ${className}`} viewBox="0 0 240 230" aria-hidden="true">
      <path
        className="stem"
        d="M12 218C48 168 58 116 82 12M24 195C96 184 148 148 220 78M48 152C112 114 144 72 174 18M34 176C108 194 156 202 218 196"
      />
      <path className="leaf leaf-a" d="M74 68C30 65 14 42 10 4c42 2 70 20 64 64Z" />
      <path className="leaf leaf-b" d="M80 105C38 115 12 98 2 64c40-8 69 4 78 41Z" />
      <path className="leaf leaf-c" d="M110 120c-8-42 9-68 44-85 10 40-1 70-44 85Z" />
      <path className="leaf leaf-d" d="M106 138c37-28 68-25 97 2-31 27-63 31-97-2Z" />
      <path className="leaf leaf-e" d="M50 165c-3-40 17-65 55-78 4 42-10 70-55 78Z" />
      <path className="leaf leaf-f" d="M66 190c38-27 68-21 95 7-33 25-65 27-95-7Z" />
      <path className="leaf leaf-g" d="M153 62c-2-36 15-58 48-70 4 36-8 60-48 70Z" />
    </svg>
  );
}

export function HeartDoodle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 36 32" fill="none" aria-hidden="true">
      <path
        d="M18 28.5C15.2 25.2 4.5 17.6 4.5 10.4C4.5 6.3 7.7 3.5 11.4 3.5C14.1 3.5 16.4 5.1 17.8 7.4C19.2 4.9 21.8 3.2 24.8 3.2C28.8 3.2 31.8 6.3 31.8 10.5C31.8 18 20.6 25.4 18 28.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BurstLines({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <path d="M10 17L4 12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M19 12L17 3" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M27 16L33 10" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function LoopArrowDoodle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 56" fill="none" aria-hidden="true">
      <path
        d="M52 10C40 4 24 14 26 27C27.5 36.5 39 36.5 39 29C39 22 29 22 23 28C17 34 15 43 16 49"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9 44L16 50L23 43"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactIcon({ type }) {
  switch (type) {
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.6 3.5h3.1l1.4 3.6-1.9 1.6a13 13 0 0 0 6.1 6.1l1.6-1.9 3.6 1.4v3.1a1.8 1.8 0 0 1-1.9 1.8C10.5 18.6 5.4 13.5 4.8 5.4A1.8 1.8 0 0 1 6.6 3.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.2" fill="currentColor" />
          <path d="M4.5 7l7.5 5.4L19.5 7" stroke="#f4ad21" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="12" cy="12" rx="4" ry="8.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.8 12h16.4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 21s6.5-5.6 6.5-10.8a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z"
            fill="currentColor"
          />
          <circle cx="12" cy="10.2" r="2.3" fill="#f4ad21" />
        </svg>
      );
    default:
      return null;
  }
}

export function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 6V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8V6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="3" y="6.5" width="18" height="13.5" rx="2.6" fill="currentColor" />
      <path d="M3.5 11.5h17" stroke="#f7c242" strokeWidth="1.8" />
      <rect x="10.4" y="10.4" width="3.2" height="2.4" rx="0.8" fill="#f7c242" />
    </svg>
  );
}

export function SkillIcon({ id }) {
  switch (id) {
    case 'figma':
      return (
        <svg viewBox="0 0 38 57" className="skill-svg figma-svg" aria-hidden="true">
          <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
          <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
        </svg>
      );
    case 'xd':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#470137" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#FF61F6"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="19"
          >
            Xd
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#0F172A" />
          <circle cx="24" cy="24" r="3.2" fill="#38BDF8" />
          <ellipse
            cx="24"
            cy="24"
            rx="13.5"
            ry="5.2"
            stroke="#38BDF8"
            strokeWidth="1.9"
            fill="none"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="13.5"
            ry="5.2"
            stroke="#38BDF8"
            strokeWidth="1.9"
            fill="none"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="13.5"
            ry="5.2"
            stroke="#38BDF8"
            strokeWidth="1.9"
            fill="none"
            transform="rotate(120 24 24)"
          />
        </svg>
      );
    case 'figjam':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="11" fill="#9747FF" />
          <path
            d="M15 28c2.5-6 6-10 9-10s3 10 6 10 4-4 5-7"
            stroke="#fff"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="31.5" cy="15.5" r="3" fill="#FFCD29" />
        </svg>
      );
    case 'framer':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="11" fill="#0D0D0D" />
          <path d="M14 11h20v9H24l10 9H14v-9h10l-10-9Z" fill="#fff" />
          <path d="M14 29h10v9l-10-9Z" fill="#0099FF" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#001E36" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="19"
          >
            Ps
          </text>
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#330000" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontFamily="Poppins, sans-serif"
            fontWeight="700"
            fontSize="19"
          >
            Ai
          </text>
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 48 48" className="skill-svg" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#3B6EF6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="20" fill="url(#canvaGrad)" />
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fill="#fff"
            fontFamily="Playfair Display, serif"
            fontStyle="italic"
            fontWeight="700"
            fontSize="23"
          >
            C
          </text>
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({ id }) {
  switch (id) {
    case 'facebook':
      return <span className="social-text">f</span>;
    case 'linkedin':
      return <span className="social-text">in</span>;
    case 'behance':
      return <span className="social-text">Bē</span>;
    case 'dribbble':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 8.5c4.5.2 8.5 2.5 11 8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.2 13.5c5-.8 9.8.2 14.3 2.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15.5 4.8c-1.8 4.4-4.8 7.5-9.5 10" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16.4" cy="7.6" r="1" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}
