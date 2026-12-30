interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

/**
 * Bespoke Masom Hair Colorist emblem:
 * Flowing golden hair-ribbon waves forming a refined "M" monogram
 * with a dimensional color-shine star accent.
 */
export function BrandLogo({
  variant = 'light',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${sizeClasses[size]} shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={`masom-gold-${variant}`} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C792" />
          <stop offset="50%" stopColor="#C89B5B" />
          <stop offset="100%" stopColor="#9A6E38" />
        </linearGradient>
        <linearGradient id={`masom-strand-${variant}`} x1="14" y1="46" x2="50" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2D9AA" />
          <stop offset="55%" stopColor="#D4AF7A" />
          <stop offset="100%" stopColor="#B68B56" />
        </linearGradient>
      </defs>

      {/* Medallion base */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="18"
        fill={isDark ? '#382C26' : '#2A211C'}
        stroke={`url(#masom-gold-${variant})`}
        strokeWidth="1.75"
      />

      {/* Subtle inner halo ring */}
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="14"
        stroke="#D4AF7A"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Flowing hair-wave "M" monogram */}
      <path
        d="M16 45C16.5 32 19.5 21 23 19.5C26 18.2 28.8 29 32 34.5C35.2 29 38 18.2 41 19.5C44.5 21 47.5 32 48 45"
        stroke={`url(#masom-strand-${variant})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Silky secondary highlight strand sweeping under the M */}
      <path
        d="M18.5 46.5C23.5 40.5 28 38.5 32 41.5C36 44.5 41.5 43.5 46.5 37.5"
        stroke="#F5DFB6"
        strokeOpacity="0.75"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Dimensional color shine sparkle (top center-right) */}
      <path
        d="M32 11.5L33.2 14.8L36.5 16L33.2 17.2L32 20.5L30.8 17.2L27.5 16L30.8 14.8L32 11.5Z"
        fill="#F2D9AA"
      />
    </svg>
  );
}
