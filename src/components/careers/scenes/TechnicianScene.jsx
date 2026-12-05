export default function TechnicianScene() {
  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      {/* Midground: Print Bed & Frame */}
      <g className="cs-layer-mid">
        <path
          d="M48 152 H292 M58 152 V46 H196 V152"
          stroke="#F5F2EC"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
        <rect x="76" y="144" width="102" height="8" fill="#1A1D22" stroke="#B8935A" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>

      {/* Foreground: Sliding Gantry, Layer-by-Layer Stack, Sparks & Miniature Touch-up */}
      <g className="cs-layer-fg">
        {/* Stacked Additive Build Layers */}
        {[0, 1, 2, 3, 4].map((layer) => (
          <rect
            key={layer}
            x={96 + layer * 3}
            y={134 - layer * 10}
            width={62 - layer * 6}
            height="8"
            rx="0.8"
            fill="#B8935A"
            fillOpacity="0.2"
            stroke="#F5F2EC"
            strokeOpacity="0.85"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
            className="cs-anim tech-layer"
            style={{ animationDelay: `${0.3 + layer * 0.4}s` }}
          />
        ))}

        {/* Horizontal Gantry Rail & Sliding Print Head */}
        <line x1="58" y1="68" x2="196" y2="68" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <g className="cs-anim tech-gantry">
          <rect x="-10" y="60" width="20" height="16" rx="1" fill="#1A1D22" stroke="#B8935A" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <path d="M-3 76 L0 86 L3 76 Z" fill="#B8935A" />
          <circle cx="-4" cy="90" r="1.4" fill="#E3C58F" className="cs-anim tech-spark" />
          <circle cx="5" cy="89" r="1.2" fill="#F5F2EC" className="cs-anim tech-spark" style={{ animationDelay: '0.25s' }} />
        </g>

        {/* Miniature Tower Being Hand-Finished Beside Printer */}
        <path
          d="M226 152 V78 H266 V152 M234 78 V62 H258 V78"
          fill="#1A1D22"
          stroke="#F5F2EC"
          strokeOpacity="0.8"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
        <g className="cs-anim tech-brush">
          <path d="M270 92 L292 68 M264 98 L272 90 L274 93 L266 100 Z" stroke="#B8935A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      </g>
    </svg>
  );
}
