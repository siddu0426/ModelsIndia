/**
 * Minimal architectural brand mark + wordmark for MODELS INDIA.
 */
export default function BrandMark({ light = true }) {
  const primaryText = light ? 'text-[#F5F2EC]' : 'text-[#0E0F11]';
  const subStroke = light ? '#F5F2EC' : '#0E0F11';

  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3 min-h-[44px] group focus-visible:outline-none shrink-0"
      aria-label="MODELS INDIA — Home"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M6 27V11L18 5L30 11V27"
          stroke="#B8935A"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M18 5V31" stroke="#B8935A" strokeWidth="1.5" />
        <path
          d="M6 19L18 25L30 19"
          stroke={subStroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M4 27H32" stroke="#B8935A" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-lg sm:text-xl tracking-wide uppercase ${primaryText}`}>
        MODELS <span className="text-[#B8935A]">INDIA</span>
      </span>
    </a>
  );
}
