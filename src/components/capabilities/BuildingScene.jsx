import { useId } from 'react';

/**
 * Isometric Commercial Tower Complex SVG.
 * Uses scoped classes (`.cap-layer-*`, `.bld-*`) and `useId()` gradient IDs
 * so zero static DOM IDs ever collide across desktop, mobile, and reduced-motion views.
 */
export default function BuildingScene({ stage }) {
  const uid = useId().replace(/:/g, '');
  const ambientGlowId = `${uid}-ambient`;
  const laserGlowId = `${uid}-laser`;
  const sweepGradId = `${uid}-sweep`;

  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      aria-hidden="true"
      data-stage={stage}
      className="w-full h-full max-h-[540px] select-none"
    >
      <defs>
        <radialGradient id={ambientGlowId} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#B8935A" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#B8935A" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={laserGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F2EC" stopOpacity="1" />
          <stop offset="40%" stopColor="#B8935A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sweepGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8935A" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#B8935A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* STAGE 01: Blueprint Grid, Base Construction Lines & CAD Labels */}
      <g className="cap-svg-layer cap-layer-blueprint">
        <path
          d="M320 220 L552 326 L320 434 L88 326 Z"
          stroke="#B8935A"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          className="cap-draw"
        />
        <path
          d="M146 299 L378 407 M204 273 L436 380 M262 246 L494 353"
          stroke="#F5F2EC"
          strokeOpacity="0.14"
          strokeWidth="0.75"
          className="cap-draw"
        />
        <path
          d="M146 353 L378 246 M204 380 L436 273 M262 407 L494 299"
          stroke="#F5F2EC"
          strokeOpacity="0.14"
          strokeWidth="0.75"
          className="cap-draw"
        />
        <path
          d="M198 326 L320 270 L452 330 L330 388 Z"
          stroke="#B8935A"
          strokeOpacity="0.35"
          strokeDasharray="4 4"
          strokeWidth="0.9"
        />
        <path
          d="M126 322 L274 391"
          stroke="#F5F2EC"
          strokeOpacity="0.32"
          strokeDasharray="5 4"
          strokeWidth="0.9"
        />
        <g fill="#B8935A" fillOpacity="0.85" fontSize="9" letterSpacing="2">
          <text x="68" y="218">CAD</text>
          <text x="488" y="212">MASTER PLAN</text>
          <text x="498" y="424">GRID 1:500</text>
        </g>
        <path d="M96 215 H122 M522 222 V246" stroke="#B8935A" strokeOpacity="0.4" strokeWidth="0.75" />
      </g>

      {/* STAGE 02: Dimension Lines, Scale Bar & Structural Tower Wireframes */}
      <g className="cap-svg-layer cap-layer-engineering">
        <path
          d="M72 338 L310 449 M568 338 L330 449"
          stroke="#B8935A"
          strokeOpacity="0.5"
          strokeWidth="0.85"
          className="cap-draw"
        />
        <g transform="translate(56, 424)">
          <path d="M0 0 H72 M0 -4 V4 M24 -3 V3 M48 -3 V3 M72 -4 V4" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
          <rect x="0" y="-2" width="24" height="4" fill="#B8935A" fillOpacity="0.6" />
          <text x="0" y="14" fill="#B3AEA4" fontSize="8" letterSpacing="1.5">0   25   50M</text>
          <g className="cap-scale-pulse">
            <rect x="82" y="-10" width="46" height="16" rx="1" stroke="#B8935A" strokeOpacity="0.65" fill="#0E0F11" />
            <text x="89" y="1" fill="#B8935A" fontSize="8.5" letterSpacing="1.4">1:500</text>
          </g>
        </g>
        <path
          d="M320 96 L362 115 L362 292 L320 311 L278 292 L278 115 Z M278 115 L320 134 L362 115 M320 134 V311"
          stroke="#F5F2EC"
          strokeOpacity="0.45"
          strokeWidth="0.95"
          className="cap-draw"
        />
        <path
          d="M236 164 L268 179 L268 308 L236 323 L204 308 L204 179 Z M204 179 L236 194 L268 179 M236 194 V323"
          stroke="#F5F2EC"
          strokeOpacity="0.38"
          strokeWidth="0.9"
          className="cap-draw"
        />
        <path
          d="M402 224 L440 242 L440 316 L402 334 L364 316 L364 242 Z M364 242 L402 260 L440 242 M402 260 V334"
          stroke="#F5F2EC"
          strokeOpacity="0.38"
          strokeWidth="0.9"
          className="cap-draw"
        />
      </g>

      {/* STAGE 03: Digital Manufacturing — Flat Cut-Out Parts & Animated Laser Head */}
      <g className="cap-svg-layer cap-layer-laser">
        <path
          d="M270 302 L320 279 L370 302 L320 325 Z"
          fill="#B8935A"
          fillOpacity="0.1"
          stroke="#B8935A"
          strokeOpacity="0.7"
          strokeWidth="1"
          className="cap-draw"
        />
        <path
          d="M196 312 L236 293 L276 312 L236 331 Z M356 320 L402 298 L448 320 L402 342 Z"
          fill="#B8935A"
          fillOpacity="0.08"
          stroke="#B8935A"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          className="cap-draw"
        />
        <g transform="translate(56, 74)">
          <rect x="0" y="0" width="136" height="22" rx="1" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" />
          <text x="10" y="14" fill="#B8935A" fontSize="8.5" letterSpacing="1.6">LASER CUT / 3D PRINT</text>
        </g>
        <g className="cap-laser-head bld-laser-head">
          <circle cx="0" cy="0" r="14" fill={`url(#${laserGlowId})`} />
          <circle cx="0" cy="0" r="3" fill="#F5F2EC" />
        </g>
      </g>

      {/* STAGE 04: Fabrication & Assembly — Solid Isometric Base & Stacked Towers */}
      <g className="cap-svg-layer cap-layer-assembly">
        <g className="cap-rise" style={{ transitionDelay: '0ms' }}>
          <path d="M88 326 L320 434 L320 448 L88 340 Z" fill="#181A1F" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M320 434 L552 326 L552 340 L320 448 Z" fill="#121418" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M320 220 L552 326 L320 434 L88 326 Z" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" strokeWidth="1" />
        </g>
        <g className="cap-rise" style={{ transitionDelay: '90ms' }}>
          <path d="M362 326 L396 342 L396 364 L362 348 Z" fill="#23262C" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.8" />
          <path d="M396 342 L430 326 L430 348 L396 364 Z" fill="#1A1C21" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.8" />
          <path d="M396 310 L430 326 L396 342 L362 326 Z" fill="#2D3038" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
        <g className="cap-rise" style={{ transitionDelay: '180ms' }}>
          <path d="M364 242 L402 260 L402 334 L364 316 Z" fill="#22252C" stroke="#F5F2EC" strokeOpacity="0.4" strokeWidth="0.85" />
          <path d="M402 260 L440 242 L440 316 L402 334 Z" fill="#181A20" stroke="#F5F2EC" strokeOpacity="0.4" strokeWidth="0.85" />
          <path d="M402 224 L440 242 L402 260 L364 242 Z" fill="#2E3139" stroke="#B8935A" strokeOpacity="0.6" strokeWidth="0.85" />
        </g>
        <g className="cap-rise" style={{ transitionDelay: '260ms' }}>
          <path d="M204 179 L236 194 L236 323 L204 308 Z" fill="#252830" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M236 194 L268 179 L268 308 L236 323 Z" fill="#1B1D23" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M236 164 L268 179 L236 194 L204 179 Z" fill="#32353E" stroke="#B8935A" strokeOpacity="0.65" strokeWidth="0.9" />
        </g>
        <g className="cap-rise" style={{ transitionDelay: '340ms' }}>
          <path d="M278 115 L320 134 L320 311 L278 292 Z" fill="#2A2D35" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M320 134 L362 115 L362 292 L320 311 Z" fill="#1E2026" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M320 96 L362 115 L320 134 L278 115 Z" fill="#363A44" stroke="#B8935A" strokeOpacity="0.85" strokeWidth="1" />
          <path d="M320 84 L344 95 L320 106 L296 95 Z" fill="#B8935A" fillOpacity="0.22" stroke="#B8935A" strokeWidth="0.9" />
        </g>
      </g>

      {/* STAGE 05: Detailing & Finishing — Surface Lanes, Runway, Trees & Miniature Cars */}
      <g className="cap-svg-layer cap-layer-detailing">
        <path
          d="M198 326 L320 270 L452 330 L330 388 Z"
          stroke="#2B2E36"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M198 326 L320 270 L452 330 L330 388 Z"
          stroke="#F5F2EC"
          strokeOpacity="0.35"
          strokeDasharray="4 5"
          strokeWidth="0.8"
        />
        <path d="M122 320 L276 392" stroke="#252830" strokeWidth="14" strokeLinecap="butt" />
        <path
          d="M128 323 L270 389"
          stroke="#F5F2EC"
          strokeOpacity="0.65"
          strokeDasharray="6 4"
          strokeWidth="1"
        />
        <g fill="#F5F2EC" fillOpacity="0.8">
          <rect x="252" y="294" width="6" height="3" rx="0.8" transform="rotate(-24 252 294)" />
          <rect x="382" y="296" width="6" height="3" rx="0.8" transform="rotate(24 382 296)" />
          <rect x="366" y="366" width="6" height="3" rx="0.8" transform="rotate(-24 366 366)" />
        </g>
        <g fill="#B8935A" fillOpacity="0.72" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.6">
          <circle cx="288" cy="348" r="4.5" className="cap-tree" style={{ transitionDelay: '40ms' }} />
          <circle cx="302" cy="356" r="3.8" className="cap-tree" style={{ transitionDelay: '90ms' }} />
          <circle cx="316" cy="346" r="4.2" className="cap-tree" style={{ transitionDelay: '140ms' }} />
          <circle cx="464" cy="322" r="4.5" className="cap-tree" style={{ transitionDelay: '190ms' }} />
          <circle cx="478" cy="330" r="3.6" className="cap-tree" style={{ transitionDelay: '240ms' }} />
          <circle cx="176" cy="306" r="4.2" className="cap-tree" style={{ transitionDelay: '280ms' }} />
          <circle cx="188" cy="298" r="3.5" className="cap-tree" style={{ transitionDelay: '320ms' }} />
          <circle cx="348" cy="264" r="4" className="cap-tree" style={{ transitionDelay: '360ms' }} />
        </g>
      </g>

      {/* STAGE 06: Interactive Solutions — Staggered Illuminated Windows & IoT Sensor Pulse */}
      <g className="cap-svg-layer cap-layer-interactive">
        <g fill="#B8935A">
          <rect x="286" y="136" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '40ms' }} />
          <rect x="298" y="136" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '120ms' }} />
          <rect x="286" y="156" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '200ms' }} />
          <rect x="298" y="156" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '280ms' }} />
          <rect x="286" y="176" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '360ms' }} />
          <rect x="298" y="176" width="6" height="8" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '440ms' }} />

          <rect x="330" y="294" width="6" height="8" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '80ms' }} />
          <rect x="344" y="294" width="6" height="8" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '160ms' }} />
          <rect x="330" y="314" width="6" height="8" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '240ms' }} />
          <rect x="344" y="314" width="6" height="8" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '320ms' }} />
          <rect x="330" y="334" width="6" height="8" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '400ms' }} />
        </g>

        <g fill="#F5F2EC" fillOpacity="0.75">
          <rect x="212" y="198" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '150ms' }} />
          <rect x="222" y="198" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '260ms' }} />
          <rect x="212" y="216" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '340ms' }} />
          <rect x="244" y="302" width="5" height="6" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '220ms' }} />
          <rect x="244" y="320" width="5" height="6" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '380ms' }} />
        </g>

        <circle cx="332" cy="348" r="10" stroke="#B8935A" strokeWidth="1.25" className="cap-sensor-ring" />
        <circle cx="332" cy="348" r="3.5" fill="#B8935A" />
        <path
          d="M318 76 Q320 66 322 76 M312 72 Q320 58 328 72"
          stroke="#B8935A"
          strokeOpacity="0.85"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>

      {/* STAGE 07: Experience Centers — Ambient Spotlight, Rotating Sweep & Showcase Hotspot */}
      <g className="cap-svg-layer cap-layer-experience">
        <ellipse cx="320" cy="310" rx="220" ry="130" fill={`url(#${ambientGlowId})`} />
        <g className="cap-sweep">
          <path d="M320 290 L470 150 A200 200 0 0 1 515 245 Z" fill={`url(#${sweepGradId})`} />
        </g>
        <circle cx="402" cy="242" r="8" stroke="#B8935A" strokeWidth="1.2" fill="#B8935A" fillOpacity="0.2" />
        <circle cx="402" cy="242" r="3" fill="#F5F2EC" />
        <path d="M408 236 L444 196 H568" stroke="#B8935A" strokeOpacity="0.7" strokeWidth="0.9" />
        <text x="448" y="190" fill="#F5F2EC" fontSize="8.5" letterSpacing="1.6">INTERACTIVE SHOWCASE</text>
      </g>

      {/* STAGE 08: Delivery & Installation — Museum Crate Corners & Handover Badge */}
      <g className="cap-svg-layer cap-layer-handover">
        <path
          d="M66 312 L66 336 L92 350 M574 312 L574 336 L548 350 M296 446 L320 458 L344 446 M296 208 L320 196 L344 208"
          stroke="#B8935A"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="cap-draw"
        />
        <g transform="translate(466, 66)">
          <rect x="0" y="0" width="118" height="28" rx="2" fill="#0E0F11" stroke="#B8935A" strokeWidth="1.2" />
          <circle cx="16" cy="14" r="6.5" fill="#B8935A" />
          <path d="M12.8 14 L15.2 16.4 L19.5 11.8" stroke="#0E0F11" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="30" y="17.5" fill="#F5F2EC" fontSize="9" fontWeight="600" letterSpacing="1.8">HANDOVER</text>
        </g>
      </g>
    </svg>
  );
}
