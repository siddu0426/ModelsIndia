import { useId } from 'react';

export default function MechanicalScene() {
  const uid = useId().replace(/:/g, '');
  const laserGlow = `${uid}-glow`;
  const toothSym = `${uid}-tooth`;

  const ring = (count, radius) =>
    Array.from({ length: count }, (_, i) => (
      <use
        key={i}
        href={`#${toothSym}`}
        x="-3"
        y={-radius - 4}
        width="6"
        height="6"
        transform={`rotate(${(360 / count) * i})`}
      />
    ));

  return (
    <svg viewBox="0 0 340 190" fill="none" aria-hidden="true" className="w-full h-full select-none">
      <defs>
        <radialGradient id={laserGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F2EC" stopOpacity="1" />
          <stop offset="45%" stopColor="#B8935A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <symbol id={toothSym} viewBox="0 0 6 6">
          <rect x="1" y="0.5" width="4" height="5" rx="0.5" fill="#1A1D22" stroke="#B8935A" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </symbol>
      </defs>

      {/* Midground: Cutout Plate in Bottom-Right & Connecting Shaft */}
      <g className="cs-layer-mid">
        <path d="M98 92 H268" stroke="#F5F2EC" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
        <rect
          x="212"
          y="130"
          width="84"
          height="36"
          rx="1.5"
          fill="#1A1D22"
          fillOpacity="0.7"
          stroke="#B8935A"
          strokeOpacity="0.6"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
          className="cs-anim cs-draw-520"
        />
        <g className="cs-anim mech-laser">
          <circle cx="0" cy="0" r="10" fill={`url(#${laserGlow})`} />
          <circle cx="0" cy="0" r="2.2" fill="#F5F2EC" />
        </g>
      </g>

      {/* Foreground: 3 Interlocking Ratio Gears + Turbine Wheel */}
      <g className="cs-layer-fg">
        {/* Gear 1: 12 teeth (1x CW) */}
        <g transform="translate(98, 94)">
          <g className="cs-anim mech-gear-1">
            {ring(12, 28)}
            <circle cx="0" cy="0" r="26" fill="#1A1D22" stroke="#F5F2EC" strokeOpacity="0.82" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <circle cx="0" cy="0" r="9" stroke="#B8935A" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M-20 0 H20 M0 -20 V20" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        </g>

        {/* Gear 2: 8 teeth (-1.5x CCW) */}
        <g transform="translate(148, 94)">
          <g className="cs-anim mech-gear-2">
            {ring(8, 19)}
            <circle cx="0" cy="0" r="17" fill="#1A1D22" stroke="#B8935A" strokeOpacity="0.9" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <circle cx="0" cy="0" r="5" fill="#B8935A" fillOpacity="0.35" stroke="#F5F2EC" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        </g>

        {/* Gear 3: 6 teeth (+2x CW) */}
        <g transform="translate(174, 66)">
          <g className="cs-anim mech-gear-3">
            {ring(6, 13)}
            <circle cx="0" cy="0" r="12" fill="#1A1D22" stroke="#F5F2EC" strokeOpacity="0.82" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <circle cx="0" cy="0" r="3.5" fill="#B8935A" />
          </g>
        </g>

        {/* Turbine Fan Wheel */}
        <g transform="translate(262, 74)">
          <circle cx="0" cy="0" r="32" stroke="#B8935A" strokeOpacity="0.55" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          <g className="cs-anim mech-turbine">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M0 0 Q12 -10 26 -4 Q14 4 0 0 Z"
                fill="#B8935A"
                fillOpacity="0.22"
                stroke="#F5F2EC"
                strokeOpacity="0.75"
                strokeWidth="1"
                transform={`rotate(${deg})`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <circle cx="0" cy="0" r="5" fill="#1A1D22" stroke="#B8935A" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </g>
    </svg>
  );
}
