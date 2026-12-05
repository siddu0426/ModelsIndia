import { useId } from 'react';

export default function ArchitectScene() {
  const uid = useId().replace(/:/g, '');
  const winSym = `${uid}-win`;

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <symbol id={winSym} viewBox="0 0 12 9">
          <rect x="0.7" y="0.7" width="10.6" height="7.6" rx="0.8" stroke="#B8935A" strokeOpacity="0.65" strokeWidth="1" fill="#B8935A" fillOpacity="0.22" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Compass Arc, Dimension Guides & Scale Ruler */}
      <g className="cs-layer-mid">
        <path d="M238 42 A46 46 0 0 1 286 88" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cs-anim arch-compass" />
        <circle cx="240" cy="86" r="2.2" fill="#B8935A" fillOpacity="0.8" />
        <g className="cs-anim arch-dim" stroke="#B8935A" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <path d="M88 44 V146 M83 49 L88 44 L93 49 M83 141 L88 146 L93 141" />
        </g>
        <g className="cs-anim arch-ruler" transform="translate(96, 158)">
          <rect x="0" y="0" width="144" height="10" rx="1" fill="#1A1D22" stroke="#F5F2EC" strokeOpacity="0.4" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          <path d="M18 0 V4 M36 0 V6 M54 0 V4 M72 0 V6 M90 0 V4 M108 0 V6 M126 0 V4" stroke="#B8935A" strokeOpacity="0.75" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
        </g>
      </g>

      {/* Foreground: Traced Elevation, Staggered Windows & Moving Pencil */}
      <g className="cs-layer-fg">
        <path d="M74 146 H266" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path
          d="M108 146 V98 H144 V42 H200 V92 H234 V146"
          fill="#1A1D22"
          fillOpacity="0.65"
          stroke="#F5F2EC"
          strokeOpacity="0.88"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520 arch-outline"
        />
        <path d="M144 98 H200 M162 42 V32 H182 V42" stroke="#B8935A" strokeOpacity="0.75" strokeWidth="1.1" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cs-anim cs-draw-200 arch-details" />

        {/* 3 Rows of Drafting Windows */}
        <g>
          {[0, 1, 2].map((row) =>
            [0, 1].map((col) => (
              <use
                key={`${row}-${col}`}
                href={`#${winSym}`}
                x={153 + col * 20}
                y={54 + row * 15}
                width="14"
                height="10"
                className="cs-anim arch-win"
                style={{ animationDelay: `${0.9 + row * 0.25}s` }}
              />
            ))
          )}
          <use href={`#${winSym}`} x={118} y={110} width="14" height="10" className="cs-anim arch-win" style={{ animationDelay: '1.5s' }} />
          <use href={`#${winSym}`} x={209} y={108} width="14" height="10" className="cs-anim arch-win" style={{ animationDelay: '1.65s' }} />
        </g>

        {/* Moving Drafting Pencil */}
        <g className="cs-anim arch-pencil">
          <path d="M0 0 L4 -11 L9 -11 L5 0 Z" fill="#B8935A" stroke="#F5F2EC" strokeWidth="0.9" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <circle cx="0" cy="0" r="1.5" fill="#F5F2EC" />
        </g>
      </g>
    </svg>
  );
}
