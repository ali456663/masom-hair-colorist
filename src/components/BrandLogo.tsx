interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

/**
 * Luxury golden emblem for MASOM HAIR COLORIST:
 * Flowing golden wavy hair & woman's profile silhouette topped with a royal crown.
 */
export function BrandLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${sizeClasses[size]} shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={`masom-crown-gold-${variant}`} x1="12" y1="8" x2="70" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E1B8" />
          <stop offset="45%" stopColor="#D4AF7A" />
          <stop offset="100%" stopColor="#9C713B" />
        </linearGradient>
        <linearGradient id={`masom-wave-gold-${variant}`} x1="14" y1="26" x2="72" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E5C0" />
          <stop offset="55%" stopColor="#CFA466" />
          <stop offset="100%" stopColor="#996D36" />
        </linearGradient>
      </defs>

      {/* Luxury dark medallion */}
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="22"
        fill={isDark ? '#382C26' : '#241C17'}
        stroke={`url(#masom-crown-gold-${variant})`}
        strokeWidth="1.8"
      />

      {/* Royal Crown */}
      <path
        d="M35 20.5L32.8 14L38.2 17.2L41.5 11.2L44.8 17.2L50.2 14L48 20.5H35Z"
        fill={`url(#masom-crown-gold-${variant})`}
      />
      <circle cx="32.5" cy="12.8" r="1.2" fill="#F5E1B8" />
      <circle cx="41.5" cy="9.8" r="1.4" fill="#F5E1B8" />
      <circle cx="50.5" cy="12.8" r="1.2" fill="#F5E1B8" />

      {/* Elegant Woman Profile Silhouette (facing right) */}
      <path
        d="M44.5 23.5C47.5 25 49.5 28 49.5 31.8C49.5 33.4 49 34.8 49.8 36C50.4 36.9 51.3 37.6 51.1 38.5C50.9 39.2 49.9 39.6 49.7 40.3C49.5 41.1 50.3 41.6 50.1 42.3C49.9 43 49.1 43.3 49.1 44.1C49.1 45.4 48.2 46.8 46.6 47.4C44.9 48 43.4 48.8 42.8 51.2C42.2 53.5 43.6 56.8 45.8 59.5C42.5 59.8 38.2 58.6 35.5 56C33.4 53.9 32.8 50.4 33.8 46.8C35.2 41.8 37.5 36.5 37.8 31.5C38 27.6 40.8 23.5 44.5 23.5Z"
        fill={`url(#masom-crown-gold-${variant})`}
      />

      {/* Flowing Wavy Hair Strands sweeping left and right */}
      <path
        d="M43 22.8C34.5 22.2 26.5 27.5 23 35.5C20 42.5 21.8 51.8 28.5 57.5C24.5 51.5 24.8 43.5 28.5 37.5C31.5 32.6 36.8 28.5 42.2 27.5"
        fill={`url(#masom-wave-gold-${variant})`}
      />
      <path
        d="M39.5 26C31.5 28.5 25.8 35.8 25.5 44.2C25.2 51.5 29.8 58 37 61.5C32.2 56.8 30.2 50.5 31.2 44.2C32.2 38 35.5 33.2 40.2 30.5"
        stroke={`url(#masom-wave-gold-${variant})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M21 53C15.5 47 14.5 37.5 18.8 30.5C22.4 24.6 29.2 21.2 36.2 21.2"
        stroke="#F5E1B8"
        strokeOpacity="0.85"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Sweeping golden hair ribbon flourish across the bottom-right */}
      <path
        d="M45 58.5C51.5 56.2 57.5 51.5 64 49.5C67 48.6 69.5 49 71 50.2"
        stroke={`url(#masom-wave-gold-${variant})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M48 61.5C54.5 59.5 60.5 55.2 66.8 54"
        stroke="#F5E1B8"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
