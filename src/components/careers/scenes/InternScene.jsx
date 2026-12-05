import { useId } from 'react';

export default function InternScene() {
  const uid = useId().replace(/:/g, '');
  const stepSym = `${uid}-step`;

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <symbol id={stepSym} viewBox="0 0 46 20">
          <rect x="1" y="1" width="44" height="18" rx="1" fill="#1A1D22" stroke="#F5F2EC" strokeOpacity="0.82" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          <line x1="1" y1="3" x2="45" y2="3" stroke="#B8935A" strokeOpacity="0.7" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Baseline, Pencil & Cube Model on Lowest Step */}
      <g className="cs-layer-mid">
        <path d="M44 156 H296" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {/* Miniature Isometric Cube on Bottom Step */}
        <path d="M76 130 L88 124 L100 130 V142 L88 148 L76 142 Z M76 130 L88 136 L100 130 M88 136 V148" fill="#1A1D22" stroke="#B8935A" strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {/* Tiny Leaning Pencil */}
        <path d="M58 148 L66 126 L70 128 L62 150 Z" stroke="#F5F2EC" strokeOpacity="0.75" strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </g>

      {/* Foreground: Rising Steps, Climbing Marker + Flag & Summit Pulse */}
      <g className="cs-layer-fg">
        {[0, 1, 2, 3, 4].map((idx) => (
          <use
            key={idx}
            href={`#${stepSym}`}
            x={54 + idx * 42}
            y={136 - idx * 20}
            width="46"
            height="20"
            className="cs-anim intern-step"
            style={{ animationDelay: `${idx * 0.25}s` }}
          />
        ))}

        {/* Summit Pulse Ring */}
        <circle cx="245" cy="48" r="12" stroke="#B8935A" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="cs-anim intern-summit-pulse" />

        {/* Climbing Circle & Flag */}
        <g className="cs-anim intern-climber">
          <circle cx="0" cy="0" r="5" fill="#1A1D22" stroke="#B8935A" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="-5" x2="0" y2="-18" stroke="#F5F2EC" strokeWidth="1.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d="M0 -18 L11 -14 L0 -10 Z" fill="#B8935A" />
        </g>
      </g>
    </svg>
  );
}
