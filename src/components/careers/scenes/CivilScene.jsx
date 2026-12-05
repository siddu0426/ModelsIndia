import { useId } from 'react';

export default function CivilScene() {
  const uid = useId().replace(/:/g, '');
  const arrowSym = `${uid}-arr`;

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <symbol id={arrowSym} viewBox="0 0 10 14">
          <path d="M5 1 V11 M2 8 L5 11 L8 8" stroke="#B8935A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Ground Datum & Pulsing Load Arrows */}
      <g className="cs-layer-mid">
        <path d="M36 154 H304" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {[130, 170, 210].map((x, idx) => (
          <use
            key={x}
            href={`#${arrowSym}`}
            x={x - 5}
            y={82}
            width="10"
            height="14"
            className="cs-anim civil-load"
            style={{ animationDelay: `${idx * 0.3}s` }}
          />
        ))}
      </g>

      {/* Foreground: Pier Columns, Truss Bridge & Swinging Tower Crane */}
      <g className="cs-layer-fg">
        {/* Three Bridge Pier Columns */}
        {[82, 170, 258].map((x, idx) => (
          <rect
            key={x}
            x={x - 6}
            y="112"
            width="12"
            height="42"
            fill="#1A1D22"
            stroke="#F5F2EC"
            strokeOpacity="0.8"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            className="cs-anim civil-col"
            style={{ animationDelay: `${idx * 0.16}s` }}
          />
        ))}

        {/* Deck & Truss Frame */}
        <path
          d="M52 112 H288 M62 112 L82 94 L106 112 L130 94 L154 112 L178 94 L202 112 L226 94 L250 112 L274 94 M82 94 H274"
          stroke="#B8935A"
          strokeOpacity="0.9"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520 civil-truss"
        />

        {/* Tower Crane + Swinging Jib */}
        <path d="M56 154 V38 M64 154 V38 M56 44 H64" stroke="#F5F2EC" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <g transform="translate(60, 42)">
          <g className="cs-anim civil-crane-jib">
            <path d="M-20 0 H98 M0 -10 L42 0 M0 -10 L-16 0" stroke="#B8935A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <line x1="72" y1="0" x2="72" y2="30" stroke="#F5F2EC" strokeOpacity="0.75" strokeWidth="1" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
            <rect x="60" y="30" width="24" height="5" rx="0.5" fill="#B8935A" fillOpacity="0.3" stroke="#B8935A" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </g>
    </svg>
  );
}
