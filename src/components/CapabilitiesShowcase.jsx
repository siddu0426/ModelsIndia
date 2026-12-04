import { useEffect, useRef, useState } from 'react';
import { WORKFLOW_CAPABILITIES } from '../data/siteContent';

/**
 * Inline Isometric Architectural Scale Model SVG (~14 KB).
 * Driven purely by CSS cumulative `.stage-1`..`.stage-8` classes and `data-stage`.
 */
function ScaleModelSvg({ stageNumber, forceComplete = false }) {
  const activeStage = forceComplete ? 8 : stageNumber;
  const stageClasses = Array.from({ length: activeStage }, (_, i) => `stage-${i + 1}`).join(' ');

  return (
    <div
      data-stage={activeStage}
      className={`cap-svg-stage relative w-full h-full flex items-center justify-center ${stageClasses}`}
    >
      {/* Technical Hairline Frame with Corner Ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-[var(--border-dark)] rounded-[2px]"
      >
        <span className="absolute -top-px -left-px w-3 h-3 border-t border-l border-[#B8935A]" />
        <span className="absolute -top-px -right-px w-3 h-3 border-t border-r border-[#B8935A]" />
        <span className="absolute -bottom-px -left-px w-3 h-3 border-b border-l border-[#B8935A]" />
        <span className="absolute -bottom-px -right-px w-3 h-3 border-b border-r border-[#B8935A]" />
      </div>

      {/* Floating Dust-like Atmospheric Motes (CSS-only) */}
      <span
        aria-hidden="true"
        className="cap-dust pointer-events-none absolute top-[18%] left-[16%] w-1 h-1 rounded-full bg-[#B8935A]/60"
      />
      <span
        aria-hidden="true"
        className="cap-dust pointer-events-none absolute top-[32%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#F5F2EC]/30"
        style={{ animationDelay: '-4s', animationDuration: '18s' }}
      />
      <span
        aria-hidden="true"
        className="cap-dust pointer-events-none absolute bottom-[22%] left-[24%] w-1 h-1 rounded-full bg-[#B8935A]/45"
        style={{ animationDelay: '-9s', animationDuration: '16s' }}
      />

      <svg
        viewBox="0 0 640 480"
        fill="none"
        aria-hidden="true"
        className="w-full h-full max-h-[540px] select-none"
      >
        <defs>
          <radialGradient id="cap-ambient-glow" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#B8935A" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#B8935A" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cap-laser-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5F2EC" stopOpacity="1" />
            <stop offset="40%" stopColor="#B8935A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B8935A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cap-sweep-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8935A" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#B8935A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* STAGE 01: Blueprint Grid, Base Construction Lines & CAD Labels */}
        <g id="layer-blueprint" className="cap-svg-layer">
          <path
            d="M320 220 L552 326 L320 434 L88 326 Z"
            stroke="#B8935A"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            className="cap-draw"
          />
          {/* Isometric Grid Lines on Base Plate */}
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
          {/* Master-Plan Road Loop & Runway Centerlines */}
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
          {/* Floating CAD Annotations */}
          <g fill="#B8935A" fillOpacity="0.85" fontSize="9" letterSpacing="2">
            <text x="68" y="218">CAD</text>
            <text x="488" y="212">MASTER PLAN</text>
            <text x="498" y="424">GRID 1:500</text>
          </g>
          <path d="M96 215 H122 M522 222 V246" stroke="#B8935A" strokeOpacity="0.4" strokeWidth="0.75" />
        </g>

        {/* STAGE 02: Dimension Lines, Scale Bar & Structural Tower Wireframes */}
        <g id="layer-engineering" className="cap-svg-layer">
          {/* Isometric Dimension Lines */}
          <path
            d="M72 338 L310 449 M568 338 L330 449"
            stroke="#B8935A"
            strokeOpacity="0.5"
            strokeWidth="0.85"
            className="cap-draw"
          />
          {/* Scale Bar & Pulsing 1:500 Tag */}
          <g transform="translate(56, 424)">
            <path d="M0 0 H72 M0 -4 V4 M24 -3 V3 M48 -3 V3 M72 -4 V4" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
            <rect x="0" y="-2" width="24" height="4" fill="#B8935A" fillOpacity="0.6" />
            <text x="0" y="14" fill="#B3AEA4" fontSize="8" letterSpacing="1.5">0   25   50M</text>
            <g className="cap-scale-pulse">
              <rect x="82" y="-10" width="46" height="16" rx="1" stroke="#B8935A" strokeOpacity="0.65" fill="#0E0F11" />
              <text x="89" y="1" fill="#B8935A" fontSize="8.5" letterSpacing="1.4">1:500</text>
            </g>
          </g>

          {/* Wireframe Skeleton: Tall Landmark Tower */}
          <path
            d="M320 96 L362 115 L362 292 L320 311 L278 292 L278 115 Z M278 115 L320 134 L362 115 M320 134 V311"
            stroke="#F5F2EC"
            strokeOpacity="0.45"
            strokeWidth="0.95"
            className="cap-draw"
          />
          {/* Wireframe Skeleton: Mid Commercial Tower */}
          <path
            d="M236 164 L268 179 L268 308 L236 323 L204 308 L204 179 Z M204 179 L236 194 L268 179 M236 194 V323"
            stroke="#F5F2EC"
            strokeOpacity="0.38"
            strokeWidth="0.9"
            className="cap-draw"
          />
          {/* Wireframe Skeleton: Podium & Low Wing */}
          <path
            d="M402 224 L440 242 L440 316 L402 334 L364 316 L364 242 Z M364 242 L402 260 L440 242 M402 260 V334"
            stroke="#F5F2EC"
            strokeOpacity="0.38"
            strokeWidth="0.9"
            className="cap-draw"
          />
        </g>

        {/* STAGE 03: Digital Manufacturing — Flat Cut-Out Parts & Animated Laser Head */}
        <g id="layer-laser" className="cap-svg-layer">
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
          {/* Laser Cut / 3D Print Technical Callout */}
          <g transform="translate(56, 74)">
            <rect x="0" y="0" width="136" height="22" rx="1" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" />
            <text x="10" y="14" fill="#B8935A" fontSize="8.5" letterSpacing="1.6">LASER CUT / 3D PRINT</text>
          </g>
          {/* Animated Travelling Laser Dot */}
          <g className="cap-laser-head">
            <circle cx="0" cy="0" r="14" fill="url(#cap-laser-glow)" />
            <circle cx="0" cy="0" r="3" fill="#F5F2EC" />
          </g>
        </g>

        {/* STAGE 04: Fabrication & Assembly — Solid Isometric Base & Stacked Towers */}
        <g id="layer-assembly" className="cap-svg-layer">
          {/* Base Plinth Sides & Deck */}
          <g className="cap-rise" style={{ transitionDelay: '0ms' }}>
            <path d="M88 326 L320 434 L320 448 L88 340 Z" fill="#181A1F" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M320 434 L552 326 L552 340 L320 448 Z" fill="#121418" stroke="#B8935A" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M320 220 L552 326 L320 434 L88 326 Z" fill="#16181C" stroke="#B8935A" strokeOpacity="0.6" strokeWidth="1" />
          </g>

          {/* Low-Rise Annex (front-right) */}
          <g className="cap-rise" style={{ transitionDelay: '90ms' }}>
            <path d="M362 326 L396 342 L396 364 L362 348 Z" fill="#23262C" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.8" />
            <path d="M396 342 L430 326 L430 348 L396 364 Z" fill="#1A1C21" stroke="#F5F2EC" strokeOpacity="0.35" strokeWidth="0.8" />
            <path d="M396 310 L430 326 L396 342 L362 326 Z" fill="#2D3038" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.8" />
          </g>

          {/* Podium Wing (right) */}
          <g className="cap-rise" style={{ transitionDelay: '180ms' }}>
            <path d="M364 242 L402 260 L402 334 L364 316 Z" fill="#22252C" stroke="#F5F2EC" strokeOpacity="0.4" strokeWidth="0.85" />
            <path d="M402 260 L440 242 L440 316 L402 334 Z" fill="#181A20" stroke="#F5F2EC" strokeOpacity="0.4" strokeWidth="0.85" />
            <path d="M402 224 L440 242 L402 260 L364 242 Z" fill="#2E3139" stroke="#B8935A" strokeOpacity="0.6" strokeWidth="0.85" />
          </g>

          {/* Mid Commercial Tower (left) */}
          <g className="cap-rise" style={{ transitionDelay: '260ms' }}>
            <path d="M204 179 L236 194 L236 323 L204 308 Z" fill="#252830" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M236 194 L268 179 L268 308 L236 323 Z" fill="#1B1D23" stroke="#F5F2EC" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M236 164 L268 179 L236 194 L204 179 Z" fill="#32353E" stroke="#B8935A" strokeOpacity="0.65" strokeWidth="0.9" />
          </g>

          {/* Tall Landmark Tower (center) */}
          <g className="cap-rise" style={{ transitionDelay: '340ms' }}>
            <path d="M278 115 L320 134 L320 311 L278 292 Z" fill="#2A2D35" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
            <path d="M320 134 L362 115 L362 292 L320 311 Z" fill="#1E2026" stroke="#F5F2EC" strokeOpacity="0.55" strokeWidth="1" />
            <path d="M320 96 L362 115 L320 134 L278 115 Z" fill="#363A44" stroke="#B8935A" strokeOpacity="0.85" strokeWidth="1" />
            {/* Crown Parapet Accent */}
            <path d="M320 84 L344 95 L320 106 L296 95 Z" fill="#B8935A" fillOpacity="0.22" stroke="#B8935A" strokeWidth="0.9" />
          </g>
        </g>

        {/* STAGE 05: Detailing & Finishing — Surface Lanes, Runway, Trees & Miniature Cars */}
        <g id="layer-detailing" className="cap-svg-layer">
          {/* Road Loop Surface */}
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
          {/* Runway Strip */}
          <path d="M122 320 L276 392" stroke="#252830" strokeWidth="14" strokeLinecap="butt" />
          <path
            d="M128 323 L270 389"
            stroke="#F5F2EC"
            strokeOpacity="0.65"
            strokeDasharray="6 4"
            strokeWidth="1"
          />
          {/* Miniature Cars */}
          <g fill="#F5F2EC" fillOpacity="0.8">
            <rect x="252" y="294" width="6" height="3" rx="0.8" transform="rotate(-24 252 294)" />
            <rect x="382" y="296" width="6" height="3" rx="0.8" transform="rotate(24 382 296)" />
            <rect x="366" y="366" width="6" height="3" rx="0.8" transform="rotate(-24 366 366)" />
          </g>
          {/* Staggered Miniature Landscape Trees */}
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
        <g id="layer-interactive" className="cap-svg-layer">
          {/* Tall Landmark Tower Illuminated Windows (Left & Right Facades) */}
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

          {/* Mid Tower Illuminated Windows */}
          <g fill="#F5F2EC" fillOpacity="0.75">
            <rect x="212" y="198" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '150ms' }} />
            <rect x="222" y="198" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '260ms' }} />
            <rect x="212" y="216" width="5" height="6" transform="skewY(24)" className="cap-window" style={{ transitionDelay: '340ms' }} />
            <rect x="244" y="302" width="5" height="6" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '220ms' }} />
            <rect x="244" y="320" width="5" height="6" transform="skewY(-24)" className="cap-window" style={{ transitionDelay: '380ms' }} />
          </g>

          {/* Central Plaza IoT Sensor Pulse & Signal Arcs */}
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
        <g id="layer-experience" className="cap-svg-layer">
          <ellipse cx="320" cy="310" rx="220" ry="130" fill="url(#cap-ambient-glow)" />
          <g className="cap-sweep">
            <path d="M320 290 L470 150 A200 200 0 0 1 515 245 Z" fill="url(#cap-sweep-grad)" />
          </g>
          {/* Interactive Showcase Hotspot Callout */}
          <circle cx="402" cy="242" r="8" stroke="#B8935A" strokeWidth="1.2" fill="#B8935A" fillOpacity="0.2" />
          <circle cx="402" cy="242" r="3" fill="#F5F2EC" />
          <path d="M408 236 L444 196 H568" stroke="#B8935A" strokeOpacity="0.7" strokeWidth="0.9" />
          <text x="448" y="190" fill="#F5F2EC" fontSize="8.5" letterSpacing="1.6">INTERACTIVE SHOWCASE</text>
        </g>

        {/* STAGE 08: Delivery & Installation — Museum Crate Corners & Handover Badge */}
        <g id="layer-handover" className="cap-svg-layer">
          {/* Crate / Plinth Alignment Frame Corners */}
          <path
            d="M66 312 L66 336 L92 350 M574 312 L574 336 L548 350 M296 446 L320 458 L344 446 M296 208 L320 196 L344 208"
            stroke="#B8935A"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="cap-draw"
          />
          {/* Handover Verified Badge */}
          <g transform="translate(466, 66)">
            <rect x="0" y="0" width="118" height="28" rx="2" fill="#0E0F11" stroke="#B8935A" strokeWidth="1.2" />
            <circle cx="16" cy="14" r="6.5" fill="#B8935A" />
            <path d="M12.8 14 L15.2 16.4 L19.5 11.8" stroke="#0E0F11" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="30" y="17.5" fill="#F5F2EC" fontSize="9" fontWeight="600" letterSpacing="1.8">HANDOVER</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Full-bleed dark Build Journey section ("From drawing board to handover.").
 * - Desktop (>= 1024px): Scroll-pinned 100svh 2-column stage driven by a single IntersectionObserver.
 * - Mobile/Tablet (< 1024px): Compact top SVG + horizontal scroll-snap card carousel.
 * - Reduced Motion: Static 2/4-col card grid with completed scale model above.
 */
export default function CapabilitiesShowcase() {
  const [activeStage, setActiveStage] = useState(0);

  const desktopTriggerRefs = useRef([]);
  const mobileCarouselRef = useRef(null);
  const mobileCardRefs = useRef([]);

  const stageCount = WORKFLOW_CAPABILITIES.length;
  const current = WORKFLOW_CAPABILITIES[activeStage] || WORKFLOW_CAPABILITIES[0];
  const stageNumber = activeStage + 1;
  const formattedStage = String(stageNumber).padStart(2, '0');
  const formattedTotal = String(stageCount).padStart(2, '0');

  // Observe desktop vertical triggers OR mobile horizontal cards depending on viewport width
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let observer = null;

    const setupObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (reducedMq.matches) return;

      if (desktopMq.matches) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const idx = Number(entry.target.getAttribute('data-stage-index'));
                if (!Number.isNaN(idx)) setActiveStage(idx);
              }
            }
          },
          { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
        );
        desktopTriggerRefs.current.forEach((el) => el && observer.observe(el));
      } else {
        const root = mobileCarouselRef.current;
        if (!root) return;
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const idx = Number(entry.target.getAttribute('data-stage-index'));
                if (!Number.isNaN(idx)) setActiveStage(idx);
              }
            }
          },
          { root, threshold: 0.6 }
        );
        mobileCardRefs.current.forEach((el) => el && observer.observe(el));
      }
    };

    setupObserver();
    desktopMq.addEventListener('change', setupObserver);
    reducedMq.addEventListener('change', setupObserver);

    return () => {
      if (observer) observer.disconnect();
      desktopMq.removeEventListener('change', setupObserver);
      reducedMq.removeEventListener('change', setupObserver);
    };
  }, []);

  const handleRailClick = (idx) => {
    setActiveStage(idx);
    const triggerEl = desktopTriggerRefs.current[idx];
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const targetTop =
      window.scrollY + rect.top - window.innerHeight * 0.5 + rect.height * 0.5;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const handleMobileDotClick = (idx) => {
    setActiveStage(idx);
    const cardEl = mobileCardRefs.current[idx];
    cardEl?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="cap-blueprint-bg relative w-full text-[#F5F2EC] border-y border-[var(--border-dark)]"
    >
      {/* Screen-Reader Complete Ordered List */}
      <ol className="sr-only">
        {WORKFLOW_CAPABILITIES.map((cap, idx) => (
          <li key={cap.title}>
            Stage {idx + 1}: {cap.title}. {cap.description}{' '}
            {cap.details?.length ? `Key disciplines: ${cap.details.join(', ')}.` : ''}
          </li>
        ))}
      </ol>

      {/* =====================================================================
          DESKTOP (>= 1024px): Scroll-Pinned Build Journey (8 x 70vh = 560vh)
         ===================================================================== */}
      <div className="cap-desktop-track relative hidden lg:block" style={{ height: '560vh' }}>
        {/* 8 Invisible Trigger Blocks */}
        <div aria-hidden="true" className="absolute inset-0 flex flex-col pointer-events-none">
          {WORKFLOW_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.title}
              ref={(el) => {
                desktopTriggerRefs.current[idx] = el;
              }}
              data-stage-index={idx}
              className="flex-1 w-full"
            />
          ))}
        </div>

        {/* Sticky 100svh Stage */}
        <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-center pt-24 pb-10">
          <div className="container-editorial flex flex-col justify-center h-full max-h-[820px]">
            {/* Band Heading */}
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6 xl:mb-8">
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
                  <p className="text-xs uppercase tracking-[0.22em] text-[#B8935A] font-medium">
                    End-to-End Studio Capabilities
                  </p>
                </div>
                <h2 id="capabilities-heading" className="type-h2 text-[#F5F2EC]">
                  From drawing board to handover.
                </h2>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#B3AEA4] tabular-nums">
                Build Stage {formattedStage} / {formattedTotal}
              </span>
            </div>

            {/* Progress Rail + 5/7 Split Stage */}
            <div className="grid grid-cols-12 gap-6 xl:gap-10 items-center flex-1 min-h-0">
              {/* Vertical Progress Rail + Left Text Panel (5 cols total) */}
              <div className="col-span-5 flex items-center gap-5 xl:gap-7">
                {/* 8-Tick Vertical Progress Rail */}
                <nav
                  aria-label="Build journey stages"
                  className="relative flex flex-col items-center justify-between py-2 shrink-0"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[1px] bg-[var(--border-dark)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[1px] bg-[#B8935A] origin-top transition-transform duration-500"
                    style={{ transform: `scaleY(${stageNumber / stageCount})` }}
                  />

                  {WORKFLOW_CAPABILITIES.map((cap, idx) => {
                    const isActive = idx === activeStage;
                    return (
                      <button
                        key={cap.title}
                        type="button"
                        onClick={() => handleRailClick(idx)}
                        aria-label={`Go to stage ${idx + 1}: ${cap.title}`}
                        aria-current={isActive ? 'step' : undefined}
                        className={`relative z-10 inline-flex items-center justify-center min-w-[44px] min-h-[34px] text-xs tabular-nums tracking-wider transition-all duration-300 cursor-pointer rounded-[2px] ${
                          isActive
                            ? 'text-[#0E0F11] bg-[#B8935A] font-semibold scale-105'
                            : idx < activeStage
                              ? 'text-[#B8935A] bg-[#0E0F11] border border-[#B8935A]/45'
                              : 'text-[#B3AEA4] bg-[#0E0F11] border border-[var(--border-dark)] hover:border-[#B8935A]/60 hover:text-[#F5F2EC]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </nav>

                {/* Cross-fading Stage Copy */}
                <div key={activeStage} className="cap-stage-text min-w-0 flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="cap-stage-num select-none">{formattedStage}</span>
                    <span className="text-sm uppercase tracking-[0.2em] text-[#B3AEA4]">
                      / {formattedTotal}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl xl:text-4xl text-[#F5F2EC] mb-3 leading-tight">
                    {current.title}
                  </h3>

                  <p className="type-body text-[#B3AEA4] mb-5">{current.description}</p>

                  {current.details?.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {current.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-xs px-3 py-1.5 bg-[#16181C] border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC]/90 rounded-[2px] transition-colors"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Right Isometric Architectural Scale Model Stage (7 cols) */}
              <div className="col-span-7 h-full max-h-[540px] flex items-center justify-center">
                <ScaleModelSvg stageNumber={stageNumber} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TABLET & MOBILE (< 1024px): Compact SVG + Horizontal Snap Carousel
         ===================================================================== */}
      <div className="cap-mobile-track lg:hidden py-14 sm:py-16">
        <div className="container-editorial mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium">
              End-to-End Studio Capabilities
            </p>
          </div>
          <h2 className="type-h2 text-[#F5F2EC]">From drawing board to handover.</h2>
        </div>

        {/* Compact Isometric Stage */}
        <div className="container-editorial mb-6">
          <div className="aspect-[4/3] w-full max-w-xl mx-auto">
            <ScaleModelSvg stageNumber={stageNumber} />
          </div>
        </div>

        {/* Horizontal Scroll-Snap Stage Cards */}
        <div
          ref={mobileCarouselRef}
          className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 pb-2"
          style={{ touchAction: 'pan-x pan-y' }}
        >
          {WORKFLOW_CAPABILITIES.map((cap, idx) => (
            <article
              key={cap.title}
              ref={(el) => {
                mobileCardRefs.current[idx] = el;
              }}
              data-stage-index={idx}
              className={`w-[85vw] sm:w-[70vw] max-w-md shrink-0 snap-center bg-[#16181C] border rounded-[2px] p-6 flex flex-col justify-between gap-4 ${
                idx === activeStage
                  ? 'border-[#B8935A]'
                  : 'border-[var(--border-dark)]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3">
                  <span className="font-display text-4xl text-transparent [-webkit-text-stroke:1.25px_#B8935A]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#B3AEA4]">
                    0{idx + 1} / {formattedTotal}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-[#F5F2EC] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#B3AEA4] leading-relaxed">{cap.description}</p>
              </div>

              {cap.details?.length > 0 && (
                <ul className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-dark)]">
                  {cap.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-[11px] px-2.5 py-1 bg-[#0E0F11] border border-[var(--border-dark)] text-[#F5F2EC]/85 rounded-[2px]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Dot Indicators (44x44 touch targets) */}
        <div className="flex flex-wrap items-center justify-center gap-0.5 mt-4 px-2">
          {WORKFLOW_CAPABILITIES.map((cap, idx) => (
            <button
              key={cap.title}
              type="button"
              onClick={() => handleMobileDotClick(idx)}
              aria-label={`View stage ${idx + 1}: ${cap.title}`}
              aria-current={idx === activeStage ? 'true' : undefined}
              className="inline-flex items-center justify-center w-11 h-11 group cursor-pointer"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  idx === activeStage
                    ? 'w-6 bg-[#B8935A]'
                    : 'w-2.5 bg-[#F5F2EC]/30 group-hover:bg-[#F5F2EC]/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          REDUCED MOTION FALLBACK: Static Grid + Completed Scale Model
         ===================================================================== */}
      <div className="cap-reduced-grid py-16">
        <div className="container-editorial">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium">
                End-to-End Studio Capabilities
              </p>
            </div>
            <h2 className="type-h2 text-[#F5F2EC]">From drawing board to handover.</h2>
          </div>

          <div className="aspect-[16/10] max-w-3xl mx-auto mb-12">
            <ScaleModelSvg stageNumber={8} forceComplete />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_CAPABILITIES.map((cap, idx) => (
              <article
                key={cap.title}
                className="p-5 bg-[#16181C] border border-[var(--border-dark)] rounded-[2px] flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8935A] font-medium">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg text-[#F5F2EC] mt-1 mb-2">{cap.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B3AEA4] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
                {cap.details?.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-dark)]">
                    {cap.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[11px] px-2 py-1 bg-[#0E0F11] border border-[var(--border-dark)] text-[#F5F2EC]/85 rounded-[2px]"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
