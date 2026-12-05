import { useId } from 'react';

/**
 * Isometric Aviation Infrastructure & International Airport Scale Model SVG (~18 KB).
 * Same 2.5D ground plane (640x480 viewBox) and editorial technical palette as BuildingScene.
 * Driven purely by parent `.stage-1`..`.stage-8`, `[data-stage]`, and `.cap-paused` CSS classes.
 */
export default function AirportScene({ stage }) {
  const uid = useId().replace(/:/g, '');
  const ambientGlowId = `${uid}-ap-ambient`;
  const laserGlowId = `${uid}-ap-laser`;
  const sweepGradId = `${uid}-ap-sweep`;
  const beaconGradId = `${uid}-ap-beacon`;
  const planeSymId = `${uid}-ap-plane`;
  const treeSymId = `${uid}-ap-tree`;
  const carSymId = `${uid}-ap-car`;

  const runwayLights = [
    [164, 307],
    [194, 321],
    [224, 335],
    [254, 349],
    [284, 363],
    [314, 377],
    [344, 391],
    [154, 323],
    [184, 337],
    [214, 351],
    [244, 365],
    [274, 379],
    [304, 393],
    [334, 407],
  ];

  const approachLights = [
    [116, 294],
    [126, 299],
    [136, 304],
    [146, 309],
  ];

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
          <stop offset="0%" stopColor="#B8935A" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#B8935A" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={laserGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5F2EC" stopOpacity="1" />
          <stop offset="42%" stopColor="#B8935A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sweepGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8935A" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#B8935A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={beaconGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B8935A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
        </linearGradient>

        {/* Reusable Isometric Aircraft Silhouette */}
        <symbol id={planeSymId} viewBox="-16 -12 32 24">
          <path
            d="M12 0 L3 -1.6 L-5 -10 L-7 -10 L-2.5 -1.4 L-9 -1.2 L-12.5 -4.6 L-14 -4.6 L-11.5 0 L-14 4.6 L-12.5 4.6 L-9 1.2 L-2.5 1.4 L-7 10 L-5 10 L3 1.6 Z"
            fill="currentColor"
            stroke="#0E0F11"
            strokeWidth="0.6"
          />
        </symbol>

        {/* Reusable Miniature Landscaping Tree */}
        <symbol id={treeSymId} viewBox="-6 -6 12 12">
          <circle cx="0" cy="0" r="4" fill="#B8935A" fillOpacity="0.72" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.6" />
        </symbol>

        {/* Reusable Ground Vehicle / Terminal Shuttle */}
        <symbol id={carSymId} viewBox="-5 -3 10 6">
          <rect x="-3.5" y="-1.6" width="7" height="3.2" rx="0.9" fill="#F5F2EC" fillOpacity="0.85" />
        </symbol>
      </defs>

      {/* STAGE 01: Blueprint Grid, Runway Axes, Terminal & Apron Footprint */}
      <g className="cap-svg-layer cap-layer-blueprint">
        {/* Isometric Plinth Footprint */}
        <path
          d="M320 220 L552 326 L320 434 L88 326 Z"
          stroke="#B8935A"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          className="cap-draw"
        />
        {/* Isometric Grid Lines */}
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
        {/* Main & Secondary Runway Construction Axes */}
        <path
          d="M138 303 L378 415 M468 314 L294 395"
          stroke="#B8935A"
          strokeOpacity="0.45"
          strokeDasharray="5 4"
          strokeWidth="0.9"
          className="cap-draw"
        />
        {/* Terminal & Apron Boundary Construction Box */}
        <path
          d="M294 270 L396 317 L344 341 L242 294 Z M198 302 L374 384"
          stroke="#F5F2EC"
          strokeOpacity="0.32"
          strokeWidth="0.85"
          className="cap-draw"
        />
        <g fill="#B8935A" fillOpacity="0.85" fontSize="9" letterSpacing="2">
          <text x="68" y="218">CAD</text>
          <text x="488" y="212">MASTER PLAN</text>
          <text x="518" y="424">1:400</text>
        </g>
        <path d="M96 215 H122 M522 222 V246" stroke="#B8935A" strokeOpacity="0.4" strokeWidth="0.75" />
      </g>

      {/* STAGE 02: Dimension Lines, Scale Bar, Terminal Roof Ribs & ATC Tower Skeleton */}
      <g className="cap-svg-layer cap-layer-engineering">
        {/* Dimension Lines: Runway Length & Terminal Envelope */}
        <path
          d="M72 338 L310 449 M568 338 L330 449 M146 324 L158 306 M348 416 L360 398"
          stroke="#B8935A"
          strokeOpacity="0.5"
          strokeWidth="0.85"
          className="cap-draw"
        />
        {/* Scale Bar & Pulsing 1:400 Tag */}
        <g transform="translate(56, 424)">
          <path d="M0 0 H72 M0 -4 V4 M24 -3 V3 M48 -3 V3 M72 -4 V4" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
          <rect x="0" y="-2" width="24" height="4" fill="#B8935A" fillOpacity="0.6" />
          <text x="0" y="14" fill="#B3AEA4" fontSize="8" letterSpacing="1.5">0   100  200M</text>
          <g className="cap-scale-pulse">
            <rect x="82" y="-10" width="46" height="16" rx="1" stroke="#B8935A" strokeOpacity="0.65" fill="#0E0F11" />
            <text x="89" y="1" fill="#B8935A" fontSize="8.5" letterSpacing="1.4">1:400</text>
          </g>
        </g>

        {/* Sweeping Terminal Curved Roof Structural Ribs */}
        <path
          d="M294 256 Q344 260 396 304 M282 264 Q332 268 384 312 M270 272 Q320 276 372 320 M294 256 L270 272 M396 304 L372 320"
          stroke="#F5F2EC"
          strokeOpacity="0.48"
          strokeWidth="0.9"
          className="cap-draw"
        />
        {/* ATC Tower Wireframe Skeleton */}
        <path
          d="M420 218 L434 224 L434 304 L420 310 L406 304 L406 224 Z M420 206 L440 215 L420 225 L400 215 Z"
          stroke="#F5F2EC"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          className="cap-draw"
        />
      </g>

      {/* STAGE 03: Digital Manufacturing — Cut-Out Parts & Travelling Laser Head */}
      <g className="cap-svg-layer cap-layer-laser">
        {/* Flat Cut-Out Terminal Roof & Runway Strip Sheets */}
        <path
          d="M286 254 L400 307 L370 322 L256 269 Z"
          fill="#B8935A"
          fillOpacity="0.1"
          stroke="#B8935A"
          strokeOpacity="0.75"
          strokeWidth="1"
          className="cap-draw"
        />
        <path
          d="M152 315 L356 409 L364 397 L160 303 Z"
          fill="#B8935A"
          fillOpacity="0.08"
          stroke="#B8935A"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          className="cap-draw"
        />
        {/* Cut-Out Parked Aircraft Sheet Outline */}
        <rect
          x="220"
          y="310"
          width="36"
          height="24"
          rx="1"
          transform="rotate(24 238 322)"
          fill="#B8935A"
          fillOpacity="0.08"
          stroke="#B8935A"
          strokeOpacity="0.6"
          strokeWidth="0.85"
          className="cap-draw"
        />
        <g transform="translate(56, 74)">
          <rect x="0" y="0" width="136" height="22" rx="1" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" />
          <text x="10" y="14" fill="#B8935A" fontSize="8.5" letterSpacing="1.6">LASER CUT / 3D PRINT</text>
        </g>
        <g className="cap-laser-head ap-laser-head">
          <circle cx="0" cy="0" r="14" fill={`url(#${laserGlowId})`} />
          <circle cx="0" cy="0" r="3" fill="#F5F2EC" />
        </g>
      </g>

      {/* STAGE 04: Fabrication & Assembly — Plinth, Runways, Piers, Terminal & ATC Tower */}
      <g className="cap-svg-layer cap-layer-assembly">
        {/* Solid Plinth */}
        <g className="cap-rise" style={{ transitionDelay: '0ms' }}>
          <path d="M88 326 L320 434 L320 448 L88 340 Z" fill="#181A1F" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M320 434 L552 326 L552 340 L320 448 Z" fill="#121418" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M320 220 L552 326 L320 434 L88 326 Z" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" strokeWidth="1" />
        </g>

        {/* Solid Runways & Parallel Taxiway Slab */}
        <g className="cap-rise" style={{ transitionDelay: '70ms' }}>
          <path d="M466 312 L302 389" stroke="#22252D" strokeWidth="14" strokeLinecap="butt" />
          <path d="M198 302 L374 384" stroke="#22252D" strokeWidth="7" strokeLinecap="round" />
          <path d="M226 315 L212 329 M292 346 L278 360 M354 374 L340 388" stroke="#22252D" strokeWidth="5.5" />
          <path d="M156 312 L356 404" stroke="#262A33" strokeWidth="18" strokeLinecap="butt" />
          <path d="M150 303 L362 401 M144 320 L350 415" stroke="#B8935A" strokeOpacity="0.32" strokeWidth="0.7" />
        </g>

        {/* Three Concourse Piers Extending onto Apron */}
        <g className="cap-rise" style={{ transitionDelay: '150ms' }}>
          <path d="M286 286 L252 302 L262 307 L296 291 Z" fill="#2A2D36" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M252 302 L262 307 L262 315 L252 310 Z" fill="#1E2027" />
          <path d="M324 304 L290 320 L300 325 L334 309 Z" fill="#2A2D36" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M290 320 L300 325 L300 333 L290 328 Z" fill="#1E2027" />
          <path d="M360 320 L326 336 L336 341 L370 325 Z" fill="#2A2D36" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M326 336 L336 341 L336 349 L326 344 Z" fill="#1E2027" />
        </g>

        {/* Main Terminal Complex + Sweeping Roof Volume */}
        <g className="cap-rise" style={{ transitionDelay: '230ms' }}>
          {/* Landside Parking Garage Block */}
          <path d="M312 246 L348 263 L348 275 L312 258 Z" fill="#20232A" stroke="#F5F2EC" strokeOpacity="0.3" strokeWidth="0.7" />
          <path d="M348 263 L370 253 L370 265 L348 275 Z" fill="#181A20" />
          <path d="M334 236 L370 253 L348 263 L312 246 Z" fill="#282B34" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.7" />

          {/* Terminal Facade Extrusion */}
          <path d="M270 272 L372 320 L372 336 L270 288 Z" fill="#252831" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.85" />
          <path d="M372 320 L396 308 L396 324 L372 336 Z" fill="#1A1C23" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.85" />
          {/* Sweeping Curved Wing Roof */}
          <path
            d="M270 272 Q330 242 396 304 L372 320 Q314 270 270 272 Z"
            fill="#323642"
            stroke="#B8935A"
            strokeOpacity="0.8"
            strokeWidth="0.95"
          />
          <path
            d="M294 256 Q344 260 396 304 L372 320 Q320 276 270 272 Z"
            fill="#2C303A"
            fillOpacity="0.88"
            stroke="#B8935A"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
        </g>

        {/* Slim ATC Control Tower & Glass Cab */}
        <g className="cap-rise" style={{ transitionDelay: '320ms' }}>
          <path d="M412 224 L420 228 L420 310 L412 306 Z" fill="#252831" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.85" />
          <path d="M420 228 L428 224 L428 306 L420 310 Z" fill="#1A1C23" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.85" />
          {/* Flared Cab Glass & Cap */}
          <path d="M402 214 L420 223 L420 233 L402 224 Z" fill="#2E323D" stroke="#B8935A" strokeOpacity="0.8" strokeWidth="0.9" />
          <path d="M420 223 L438 214 L438 224 L420 233 Z" fill="#1D2028" stroke="#B8935A" strokeOpacity="0.8" strokeWidth="0.9" />
          <path d="M420 205 L438 214 L420 223 L402 214 Z" fill="#393E4A" stroke="#B8935A" strokeWidth="1" />
          <line x1="420" y1="205" x2="420" y2="192" stroke="#B8935A" strokeWidth="1" />
        </g>
      </g>

      {/* STAGE 05: Detailing & Finishing — Markings, Stand Lines, Parked Planes, Road/Trees */}
      <g className="cap-svg-layer cap-layer-detailing">
        {/* Landside Viaduct Access Road Loop */}
        <path
          d="M254 270 Q320 226 402 276"
          stroke="#2A2D35"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M254 270 Q320 226 402 276"
          stroke="#F5F2EC"
          strokeOpacity="0.38"
          strokeDasharray="3 4"
          strokeWidth="0.7"
        />

        {/* Runway Centerlines & Threshold Bars */}
        <path
          d="M168 318 L342 398 M458 316 L312 384"
          stroke="#F5F2EC"
          strokeOpacity="0.7"
          strokeDasharray="6 4"
          strokeWidth="1"
        />
        <path
          d="M155 307 L162 311 M152 312 L159 316 M344 394 L351 398 M341 399 L348 403"
          stroke="#F5F2EC"
          strokeOpacity="0.75"
          strokeWidth="1.2"
        />
        <text x="166" y="332" fill="#F5F2EC" fillOpacity="0.65" fontSize="6.5" letterSpacing="0.8" transform="rotate(24 166 332)">09</text>
        <text x="328" y="388" fill="#F5F2EC" fillOpacity="0.65" fontSize="6.5" letterSpacing="0.8" transform="rotate(24 328 388)">27</text>

        {/* Taxiway Centerline & Apron Stand Lead-Ins */}
        <path
          d="M204 305 L370 382 M254 314 L240 321 M292 332 L278 339 M328 348 L314 355"
          stroke="#B8935A"
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />

        {/* 5 Parked Aircraft Silhouettes */}
        <g color="#D8D4CC">
          <use href={`#${planeSymId}`} x="224" y="310" width="24" height="18" transform="rotate(-155 236 319)" />
          <use href={`#${planeSymId}`} x="262" y="328" width="24" height="18" transform="rotate(-155 274 337)" />
          <use href={`#${planeSymId}`} x="298" y="344" width="24" height="18" transform="rotate(-155 310 353)" />
          <use href={`#${planeSymId}`} x="342" y="330" width="22" height="16" transform="rotate(-24 353 338)" />
          <use href={`#${planeSymId}`} x="414" y="312" width="22" height="16" transform="rotate(24 425 320)" />
        </g>

        {/* Miniature Vehicles on Viaduct Loop */}
        <use href={`#${carSymId}`} x="282" y="250" width="10" height="6" transform="rotate(-24 287 253)" />
        <use href={`#${carSymId}`} x="366" y="254" width="10" height="6" transform="rotate(24 371 257)" />
        <use href={`#${carSymId}`} x="394" y="276" width="10" height="6" transform="rotate(24 399 279)" />

        {/* Staggered Miniature Landscape Trees */}
        <g>
          <use href={`#${treeSymId}`} x="234" y="276" width="10" height="10" className="cap-tree" style={{ transitionDelay: '40ms' }} />
          <use href={`#${treeSymId}`} x="246" y="282" width="9" height="9" className="cap-tree" style={{ transitionDelay: '90ms' }} />
          <use href={`#${treeSymId}`} x="378" y="280" width="10" height="10" className="cap-tree" style={{ transitionDelay: '140ms' }} />
          <use href={`#${treeSymId}`} x="392" y="288" width="9" height="9" className="cap-tree" style={{ transitionDelay: '190ms' }} />
          <use href={`#${treeSymId}`} x="454" y="346" width="10" height="10" className="cap-tree" style={{ transitionDelay: '240ms' }} />
          <use href={`#${treeSymId}`} x="468" y="338" width="9" height="9" className="cap-tree" style={{ transitionDelay: '290ms' }} />
        </g>
      </g>

      {/* STAGE 06: Interactive Solutions — Runway Lights, Windows, Beacon, Sensor Pulse & Takeoff */}
      <g className="cap-svg-layer cap-layer-interactive">
        {/* Chasing Runway Edge Lights & Approach Lights */}
        {runwayLights.map(([cx, cy], i) => (
          <circle
            key={`rl-${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="1.9"
            fill="#F5F2EC"
            className="ap-runway-light"
            style={{ animationDelay: `${(i % 7) * 180}ms` }}
          />
        ))}
        {approachLights.map(([cx, cy], i) => (
          <circle
            key={`al-${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2.1"
            fill="#B8935A"
            className="ap-runway-light"
            style={{ animationDelay: `${i * 140}ms` }}
          />
        ))}

        {/* Staggered Illuminated Terminal Windows */}
        <g fill="#B8935A">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={`tw-${i}`}
              x={278 + i * 15}
              y={149}
              width="7"
              height="6"
              transform="skewY(25)"
              className="cap-window"
              style={{ transitionDelay: `${40 + i * 75}ms` }}
            />
          ))}
        </g>

        {/* ATC Tower Rotating Beacon Wedge & IoT Arcs */}
        <g transform="translate(420, 192)">
          <g className="ap-beacon-sweep">
            <path d="M0 0 L42 -14 A44 44 0 0 1 36 14 Z" fill={`url(#${beaconGradId})`} />
          </g>
        </g>
        <circle cx="420" cy="192" r="2.5" fill="#B8935A" />
        <path
          d="M413 184 Q420 176 427 184 M408 179 Q420 168 432 179"
          stroke="#B8935A"
          strokeOpacity="0.8"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Terminal Sensor Pulse Ring */}
        <circle cx="332" cy="296" r="11" stroke="#B8935A" strokeWidth="1.25" className="cap-sensor-ring" />
        <circle cx="332" cy="296" r="3.5" fill="#B8935A" />

        {/* Looping Moving Aircraft on Main Runway (CSS transform only, Stage 06+ ) */}
        <g className="ap-live-plane" color="#B8935A">
          <g transform="rotate(24.9)">
            <use href={`#${planeSymId}`} x="-14" y="-10" width="28" height="20" />
          </g>
        </g>
      </g>

      {/* STAGE 07: Experience Centers — Ambient Spotlight, Sweep & Showcase Hotspot */}
      <g className="cap-svg-layer cap-layer-experience">
        <ellipse cx="320" cy="312" rx="224" ry="132" fill={`url(#${ambientGlowId})`} />
        <g className="cap-sweep">
          <path d="M320 296 L475 155 A200 200 0 0 1 520 250 Z" fill={`url(#${sweepGradId})`} />
        </g>
        <circle cx="334" cy="284" r="8" stroke="#B8935A" strokeWidth="1.2" fill="#B8935A" fillOpacity="0.2" />
        <circle cx="334" cy="284" r="3" fill="#F5F2EC" />
        <path d="M340 278 L442 184 H568" stroke="#B8935A" strokeOpacity="0.7" strokeWidth="0.9" />
        <text x="446" y="178" fill="#F5F2EC" fontSize="8.5" letterSpacing="1.6">INTERACTIVE SHOWCASE</text>
      </g>

      {/* STAGE 08: Delivery & Installation — Crate Frame Corners & Handover Badge */}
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
