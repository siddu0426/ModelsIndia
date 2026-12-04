import { useId, useState } from 'react';

/**
 * Responsive image component with lazy loading, object-fit: cover,
 * and an architectural blueprint fallback when an image is missing or fails to load.
 */
export default function ProjectImage({
  src,
  alt,
  title,
  category,
  className = '',
  imgClassName = '',
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  eager = false,
  darkFallback = false,
  showPendingLabel = false,
}) {
  const [failed, setFailed] = useState(false);
  const patternId = useId();
  const showFallback = !src || failed;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt || `${title || 'Project'} scale model preview`}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden ${
          darkFallback
            ? 'bg-[#121418] text-[#F5F2EC]'
            : 'bg-[#E6E0D5] text-[#0E0F11]'
        } ${className}`}
      >
        {/* Subtle Architectural Grid Lines */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={patternId}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#B8935A"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-[240px]">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 27V11L18 5L30 11V27"
              stroke="#B8935A"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M18 5V31" stroke="#B8935A" strokeWidth="1.25" />
            <path
              d="M6 19L18 25L30 19"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path d="M4 27H32" stroke="#B8935A" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {category && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8935A] font-medium">
              {category}
            </span>
          )}
          <span className="font-display text-base leading-snug opacity-90">
            {title || 'Scale Model Archive'}
          </span>
          {showPendingLabel && (
            <span className="text-[11px] uppercase tracking-[0.14em] opacity-60">
              Studio Photography Pending
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${imgClassName}`}
    />
  );
}
