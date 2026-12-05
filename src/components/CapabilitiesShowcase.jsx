import { useEffect, useRef, useState } from 'react';
import { WORKFLOW_CAPABILITIES } from '../data/siteContent';
import AirportScene from './capabilities/AirportScene';
import BuildingScene from './capabilities/BuildingScene';

const DEFAULT_SCENE = 'airport';
const ENABLE_SCENE_SWITCH = true;

function SceneToggle({ scene, onChange, className = '' }) {
  if (!ENABLE_SCENE_SWITCH) return null;

  const options = [
    { key: 'airport', label: 'Airports' },
    { key: 'buildings', label: 'Buildings' },
  ];

  return (
    <div
      role="group"
      aria-label="Model type"
      className={`inline-flex items-center border border-[var(--border-dark)] bg-[#16181C]/85 rounded-[2px] overflow-hidden ${className}`}
    >
      {options.map((opt) => {
        const isActive = scene === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.key)}
            className={`min-h-[44px] px-4 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
              isActive
                ? 'bg-[#B8935A] text-[#0E0F11] font-medium'
                : 'text-[#F5F2EC]/80 hover:text-[#F5F2EC]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Shared Stage Wrapper for the active Scale Model SVG (Airports or Buildings).
 * Applies `data-stage`, cumulative `.stage-1`..`.stage-N`, off-screen pause state,
 * technical hairline frame ticks, atmospheric motes, and a 300ms scene crossfade.
 */
function ModelStageFrame({ stageNumber, scene, paused = false, forceComplete = false }) {
  const activeStage = forceComplete ? 8 : stageNumber;
  const stageClasses = Array.from({ length: activeStage }, (_, i) => `stage-${i + 1}`).join(' ');

  return (
    <div
      data-stage={activeStage}
      data-scene={scene}
      className={`cap-svg-stage relative w-full h-full flex items-center justify-center ${stageClasses} ${
        paused ? 'cap-paused' : ''
      }`}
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

      {/* Only Active Scene Mounted (300ms crossfade on switch) */}
      <div key={scene} className="cap-scene-enter w-full h-full flex items-center justify-center">
        {scene === 'buildings' ? (
          <BuildingScene stage={activeStage} />
        ) : (
          <AirportScene stage={activeStage} />
        )}
      </div>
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
  const [activeScene, setActiveScene] = useState(DEFAULT_SCENE);
  const [isInView, setIsInView] = useState(true);

  const sectionRef = useRef(null);
  const desktopTriggerRefs = useRef([]);
  const mobileCarouselRef = useRef(null);
  const mobileCardRefs = useRef([]);

  const currentScene = ENABLE_SCENE_SWITCH ? activeScene : DEFAULT_SCENE;
  const stageCount = WORKFLOW_CAPABILITIES.length;
  const current = WORKFLOW_CAPABILITIES[activeStage] || WORKFLOW_CAPABILITIES[0];
  const stageNumber = activeStage + 1;
  const formattedStage = String(stageNumber).padStart(2, '0');
  const formattedTotal = String(stageCount).padStart(2, '0');

  // Observe desktop vertical triggers OR mobile horizontal cards, and pause CSS animations when off-screen
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let observer = null;
    const visObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    if (sectionRef.current) visObserver.observe(sectionRef.current);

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
      visObserver.disconnect();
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
      ref={sectionRef}
      aria-labelledby="capabilities-heading"
      className={`cap-blueprint-bg relative w-full text-[#F5F2EC] border-y border-[var(--border-dark)] ${
        isInView ? '' : 'cap-paused'
      }`}
    >
      {/* Screen-Reader Active Scene & Complete Ordered List */}
      <p className="sr-only">
        Active 3D model preview: {currentScene === 'buildings' ? 'Architectural Buildings' : 'Airport & Aviation Infrastructure'} scale model.
      </p>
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
            {/* Band Heading + Desktop Scene Toggle Above Stage */}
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
              <div className="flex items-center gap-4">
                <SceneToggle scene={currentScene} onChange={setActiveScene} />
                <span className="text-xs uppercase tracking-[0.2em] text-[#B3AEA4] tabular-nums">
                  Build Stage {formattedStage} / {formattedTotal}
                </span>
              </div>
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
                <ModelStageFrame
                  stageNumber={stageNumber}
                  scene={currentScene}
                  paused={!isInView}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TABLET & MOBILE (< 1024px): Compact SVG + Horizontal Snap Carousel
         ===================================================================== */}
      <div className="cap-mobile-track lg:hidden py-14 sm:py-16">
        <div className="container-editorial mb-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium">
              End-to-End Studio Capabilities
            </p>
          </div>
          <h2 className="type-h2 text-[#F5F2EC]">From drawing board to handover.</h2>
        </div>

        {ENABLE_SCENE_SWITCH && (
          <div className="container-editorial mb-4 flex justify-start sm:justify-end">
            <SceneToggle scene={currentScene} onChange={setActiveScene} />
          </div>
        )}

        {/* Compact Isometric Stage */}
        <div className="container-editorial mb-6">
          <div className="aspect-[4/3] w-full max-w-xl mx-auto">
            <ModelStageFrame
              stageNumber={stageNumber}
              scene={currentScene}
              paused={!isInView}
            />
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
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium">
                  End-to-End Studio Capabilities
                </p>
              </div>
              <h2 className="type-h2 text-[#F5F2EC]">From drawing board to handover.</h2>
            </div>
            <SceneToggle scene={currentScene} onChange={setActiveScene} />
          </div>

          <div className="aspect-[16/10] max-w-3xl mx-auto mb-12">
            <ModelStageFrame stageNumber={8} scene={currentScene} forceComplete />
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
