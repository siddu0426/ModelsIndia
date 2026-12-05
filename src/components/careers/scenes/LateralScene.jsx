import { useId } from 'react';

export default function LateralScene() {
  const uid = useId().replace(/:/g, '');
  const winSym = `${uid}-lwin`;

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <symbol id={winSym} viewBox="0 0 10 8">
          <rect x="0.5" y="0.5" width="9" height="7" rx="0.5" fill="#B8935A" stroke="#E3C58F" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Span Bridge & Curved Join Path */}
      <g className="cs-layer-mid">
        <path d="M40 154 H300" stroke="#F5F2EC" strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {/* Small Arch Bridge */}
        <path d="M96 142 H186 M106 154 C118 136 164 136 176 154" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1.15" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="cs-anim cs-draw-520" />
        {/* Curved Lateral Entry Spline */}
        <path
          d="M56 122 Q142 64 236 112"
          stroke="#B8935A"
          strokeOpacity="0.5"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
      </g>

      {/* Foreground: Studio Tower, Travelling Nodes & Arrival Pulse */}
      <g className="cs-layer-fg">
        <circle cx="56" cy="122" r="4" fill="#1A1D22" stroke="#B8935A" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />

        {/* Studio Tower on Right */}
        <path
          d="M222 154 V58 H282 V154 M236 58 V42 H268 V58"
          fill="#1A1D22"
          fillOpacity="0.85"
          stroke="#F5F2EC"
          strokeOpacity="0.88"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />

        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => (
            <use
              key={`lw-${row}-${col}`}
              href={`#${winSym}`}
              x={232 + col * 20}
              y={72 + row * 22}
              width="13"
              height="10"
              className="cs-anim lateral-win"
              style={{ animationDelay: `${2.2 + row * 0.25 + col * 0.15}s` }}
            />
          ))
        )}

        {/* Arrival Pulse Ring */}
        <circle cx="240" cy="112" r="12" stroke="#B8935A" strokeWidth="1.3" vectorEffect="non-scaling-stroke" className="cs-anim lateral-join-pulse" />

        {/* Primary & Fainter Trailing Nodes */}
        <g className="cs-anim lateral-node-1">
          <circle cx="0" cy="0" r="8" stroke="#B8935A" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx="0" cy="0" r="4" fill="#E3C58F" />
        </g>
        <g className="cs-anim lateral-node-2" opacity="0.55">
          <circle cx="0" cy="0" r="6" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          <circle cx="0" cy="0" r="3" fill="#B8935A" />
        </g>
      </g>
    </svg>
  );
}
