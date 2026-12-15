export function AppIcon({ id, size = 44 }) {
  switch (id) {
    case 'about':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="4" width="32" height="40" rx="3" fill="#FAF8F3" stroke="#191917" strokeWidth="2.5" />
          <path d="M28 4V14H38" fill="#E8E1D1" stroke="#191917" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="5" fill="#D95D39" stroke="#191917" strokeWidth="2.2" />
          <path d="M12 34C12 29.5 15.5 27 20 27C24.5 27 28 29.5 28 34" stroke="#191917" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="39" x2="31" y2="39" stroke="#191917" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'projects':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M5 12C5 10.3431 6.34315 9 8 9H19L23 14H40C41.6569 14 43 15.3431 43 17V37C43 38.6569 41.6569 40 40 40H8C6.34315 40 5 38.6569 5 37V12Z" fill="#F4B860" stroke="#191917" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="9" y="19" width="30" height="17" rx="1.5" fill="#FAF8F3" stroke="#191917" strokeWidth="2.2" />
          <path d="M15 27L19 24L15 21" stroke="#D95D39" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="31" x2="33" y2="31" stroke="#191917" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'terminal':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="4" y="8" width="40" height="32" rx="4" fill="#1C221F" stroke="#191917" strokeWidth="2.5" />
          <line x1="4" y1="16" x2="44" y2="16" stroke="#4A5E53" strokeWidth="2" />
          <circle cx="10" cy="12" r="1.8" fill="#D95D39" />
          <circle cx="16" cy="12" r="1.8" fill="#F4B860" />
          <circle cx="22" cy="12" r="1.8" fill="#5CE6A0" />
          <path d="M12 24L18 28.5L12 33" stroke="#5CE6A0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="22" y="30" width="11" height="3" rx="1" fill="#5CE6A0" />
        </svg>
      )
    case 'credentials':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="7" width="36" height="28" rx="3" fill="#FAF8F3" stroke="#191917" strokeWidth="2.5" />
          <line x1="12" y1="15" x2="26" y2="15" stroke="#191917" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="21" x2="22" y2="21" stroke="#191917" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="12" y1="27" x2="20" y2="27" stroke="#191917" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="24" r="6.5" fill="#2D6A4F" stroke="#191917" strokeWidth="2.2" />
          <path d="M29 30L27 42L32 39L37 42L35 30" fill="#D95D39" stroke="#191917" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
    case 'aksara':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="8" width="36" height="32" rx="5" fill="#2D6A4F" stroke="#191917" strokeWidth="2.5" />
          <rect x="10" y="12" width="28" height="16" rx="2" fill="#D8F3DC" stroke="#191917" strokeWidth="2" />
          <rect x="15" y="18" width="4" height="4" fill="#191917" />
          <rect x="22" y="16" width="4" height="6" fill="#D95D39" />
          <rect x="29" y="18" width="4" height="4" fill="#191917" />
          <path d="M14 34H20M17 31V37" stroke="#FAF8F3" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="31" cy="34" r="2.2" fill="#F4B860" />
          <circle cx="36" cy="32" r="2.2" fill="#D95D39" />
        </svg>
      )
    case 'contact':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="5" y="10" width="38" height="28" rx="3" fill="#FAF8F3" stroke="#191917" strokeWidth="2.5" />
          <path d="M6 12L24 26L42 12" stroke="#191917" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="37" cy="13" r="5" fill="#D95D39" stroke="#191917" strokeWidth="2" />
        </svg>
      )
  }
}
