import { useId } from 'react';

export default function ElectricalScene() {
  const uid = useId().replace(/:/g, '');
  const ledGlow = `${uid}-led`;
  const winSym = `${uid}-ewin`;

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <radialGradient id={ledGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E3C58F" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#B8935A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <symbol id={winSym} viewBox="0 0 10 8">
          <rect x="0.5" y="0.5" width="9" height="7" rx="0.5" fill="#B8935A" stroke="#E3C58F" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Base PCB Grid Traces */}
      <g className="cs-layer-mid">
        <path
          d="M46 66 H112 L134 88 H212 M46 126 H98 L120 104 H212 M134 88 V142 H212"
          stroke="#F5F2EC"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
      </g>

      {/* Foreground: Animated Current Pulses, Ping Nodes, LED Halo & Illuminated Building */}
      <g className="cs-layer-fg">
        <path
          d="M46 66 H112 L134 88 H212 M46 126 H98 L120 104 H212"
          stroke="#B8935A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim elec-pulse-trace"
        />

        {/* Sequential Nodes */}
        {[
          [46, 66],
          [46, 126],
          [134, 88],
          [120, 104],
        ].map(([cx, cy], idx) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="7" stroke="#B8935A" strokeWidth="1" vectorEffect="non-scaling-stroke" className="cs-anim elec-node-ping" style={{ animationDelay: `${idx * 0.45}s` }} />
            <circle cx={cx} cy={cy} r="3" fill="#1A1D22" stroke="#F5F2EC" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          </g>
        ))}

        {/* Glowing LED / Bulb Indicator */}
        <g transform="translate(174, 52)">
          <circle cx="0" cy="0" r="20" fill={`url(#${ledGlow})`} className="cs-anim elec-bulb-halo" />
          <path d="M-6 2 A6 6 0 1 1 6 2 C6 5 4 6 4 9 H-4 C-4 6 -6 5 -6 2 Z" fill="#1A1D22" stroke="#B8935A" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <line x1="-3" y1="12" x2="3" y2="12" stroke="#F5F2EC" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </g>

        {/* Miniature Building with Sequentially Lit Windows */}
        <path
          d="M214 156 V56 H286 V156 M206 156 H294"
          fill="#1A1D22"
          fillOpacity="0.8"
          stroke="#F5F2EC"
          strokeOpacity="0.85"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => (
            <use
              key={`ew-${row}-${col}`}
              href={`#${winSym}`}
              x={226 + col * 24}
              y={72 + row * 22}
              width="14"
              height="10"
              className="cs-anim elec-win"
              style={{ animationDelay: `${0.7 + (row * 2 + col) * 0.35}s` }}
            />
          ))
        )}
      </g>
    </svg>
  );
}
