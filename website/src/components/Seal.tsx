/**
 * Winged Lunar Eclipse emblem — shared personal mark for raffaelesollecito.org and resume.raffaelesollecito.org.
 * Pure geometric SVG (zero font dependencies, zero mask/defs ID collisions).
 */
export function Seal({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      role="img"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0a0d12" stroke="#283444" strokeWidth="1.5" />
      <circle cx="32" cy="31" r="19.5" fill="none" stroke="#8fb4db" strokeOpacity="0.46" strokeWidth="1.4" />
      <path d="M17.2 25.2 A 16 16 0 0 1 46.8 25.2 A 18.5 18.5 0 0 0 17.2 25.2 Z" fill="#8fb4db" fillOpacity="0.92" />
      <path
        d="M32 39.5 L26.5 33.5 C22 33.5 17.5 36.5 15 41 C15.2 35.5 13 31 8 28.5 C12 25 14 20.5 12 14.5 C18 20.5 24 24.5 32 25.5 C40 24.5 46 20.5 52 14.5 C50 20.5 52 25 56 28.5 C51 31 48.8 35.5 49 41 C46.5 36.5 42 33.5 37.5 33.5 Z"
        fill="#e9e6df"
      />
      <path d="M32 42 L35.2 48 L32 54.5 L28.8 48 Z" fill="#c5311d" />
      <path d="M32 26.2 L35 31.8 L32 37.2 L29 31.8 Z" fill="#0a0d12" />
      <path d="M32 28.2 L33.7 31.8 L32 35.2 L30.3 31.8 Z" fill="#c5311d" />
      <path d="M32 7 L33.1 10.7 L36.8 11.8 L33.1 12.9 L32 16.6 L30.9 12.9 L27.2 11.8 L30.9 10.7 Z" fill="#e9e6df" />
    </svg>
  );
}
