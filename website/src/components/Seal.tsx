/**
 * Solar-Eclipse Kamon — shared emblem for raffaelesollecito.org and resume.raffaelesollecito.org.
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
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0e1217" stroke="#2a3748" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24.5" fill="none" stroke="#8fb4db" strokeOpacity="0.55" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="19.8" fill="none" stroke="#e9e6df" strokeOpacity="0.2" strokeWidth="0.9" />
      <path
        d="M32 13.5 L34.6 29.4 L50.5 32 L34.6 34.6 L32 50.5 L29.4 34.6 L13.5 32 L29.4 29.4 Z"
        transform="rotate(45 32 32)"
        fill="#8fb4db"
        fillOpacity="0.62"
      />
      <path
        d="M32 6 L36.1 27.9 L58 32 L36.1 36.1 L32 58 L27.9 36.1 L6 32 L27.9 27.9 Z"
        fill="#e9e6df"
      />
      <circle cx="32" cy="32" r="9.8" fill="#0e1217" stroke="#8fb4db" strokeOpacity="0.35" strokeWidth="0.9" />
      <path d="M 29.86 25.76 A 6.6 6.6 0 1 0 38.24 34.14 A 6 6 0 0 1 29.86 25.76 Z" fill="#8fb4db" />
    </svg>
  );
}
