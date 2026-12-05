import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { CAREERS_CONTENT } from '../data/siteContent';
import { useCountUp, usePrefersReducedMotion } from '../hooks/useInView';
import Reveal from './Reveal';
import ArchitectScene from './careers/scenes/ArchitectScene';
import CivilScene from './careers/scenes/CivilScene';
import MechanicalScene from './careers/scenes/MechanicalScene';
import ElectricalScene from './careers/scenes/ElectricalScene';
import TechnicianScene from './careers/scenes/TechnicianScene';
import InternScene from './careers/scenes/InternScene';
import LateralScene from './careers/scenes/LateralScene';

const AUTO_ADVANCE_MS = 6500;
const GLIDE_MS = 1400;
const SCENE_SETTLE_DELAY_MS = 400;
const MANUAL_PAUSE_MS = 6000;
const TOUCH_RESUME_MS = 2000;

const ROLE_SCENES = {
  Architects: {
    Component: ArchitectScene,
    tags: ['Design Interpretation'],
  },
  'Civil Engineering': {
    Component: CivilScene,
    tags: ['Model Engineering'],
  },
  'Mechanical Engineering': {
    Component: MechanicalScene,
    tags: ['Digital Manufacturing', 'Fabrication & Assembly'],
  },
  'Electrical Engineering': {
    Component: ElectricalScene,
    tags: ['Interactive Solutions'],
  },
  'Skilled Technicians': {
    Component: TechnicianScene,
    tags: ['Fabrication & Assembly', 'Detailing & Finishing'],
  },
  'Internship Opportunities': {
    Component: InternScene,
    tags: ['End-to-End Studio Process'],
  },
  'Lateral Opportunities': {
    Component: LateralScene,
    tags: ['Delivery & Installation'],
  },
};

function canMouseHover() {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function getCardPositionVars(offset) {
  if (offset === 0) {
    return {
      '--sp-x': '0%',
      '--sp-x-mobile': '0%',
      '--sp-y': '0px',
      '--sp-scale': 1,
      '--sp-ry': '0deg',
      '--sp-opacity': 1,
      '--sp-blur': '0px',
      '--sp-z': 3,
      '--sp-vis': 'visible',
      '--sp-pe': 'auto',
    };
  }
  if (offset === -1) {
    return {
      '--sp-x': '-62%',
      '--sp-x-mobile': '-48%',
      '--sp-y': '40px',
      '--sp-scale': 0.82,
      '--sp-ry': '8deg',
      '--sp-opacity': 0.35,
      '--sp-blur': '1px',
      '--sp-z': 2,
      '--sp-vis': 'visible',
      '--sp-pe': 'auto',
    };
  }
  if (offset === 1) {
    return {
      '--sp-x': '62%',
      '--sp-x-mobile': '48%',
      '--sp-y': '40px',
      '--sp-scale': 0.82,
      '--sp-ry': '-8deg',
      '--sp-opacity': 0.35,
      '--sp-blur': '1px',
      '--sp-z': 2,
      '--sp-vis': 'visible',
      '--sp-pe': 'auto',
    };
  }
  return {
    '--sp-x': offset < 0 ? '-75%' : '75%',
    '--sp-x-mobile': offset < 0 ? '-52%' : '52%',
    '--sp-y': '48px',
    '--sp-scale': 0.7,
    '--sp-ry': '0deg',
    '--sp-opacity': 0,
    '--sp-blur': '2px',
    '--sp-z': 1,
    '--sp-vis': 'hidden',
    '--sp-pe': 'none',
  };
}

function CareerArrowButton({ direction, onClick, className = '' }) {
  const isPrev = direction === 'prev';
  const Icon = isPrev ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? 'Previous role' : 'Next role'}
      className={`items-center justify-center w-12 h-12 min-w-[44px] min-h-[44px] rounded-full bg-[#F5F2EC]/95 text-[#0E0F11] border border-[var(--border-light)] shadow-sm transition-colors duration-200 hover:bg-[#B8935A] hover:border-[#B8935A] hover:text-[#0E0F11] focus-visible:outline-2 focus-visible:outline-[#B8935A] focus-visible:outline-offset-3 cursor-pointer ${className}`}
    >
      <Icon className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

/**
 * Light-Theme Careers Section with 3D Spotlight Carousel & Custom Animated Role Scenes.
 */
export default function Careers({ onSelectCareer }) {
  const roles = useMemo(() => CAREERS_CONTENT.roles || [], []);
  const total = roles.length;
  const half = Math.floor(total / 2);
  const reducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [settledIndex, setSettledIndex] = useState(null);
  const [navVersion, setNavVersion] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [ripple, setRipple] = useState(null);

  const careerCount = useCountUp(total, hasEnteredView, 1100);

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const spotlightRafRef = useRef(null);
  const glideUntilRef = useRef(0);
  const prevSceneIndexRef = useRef(0);
  const sceneTimerRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const touchTimerRef = useRef(null);
  const rippleTimerRef = useRef(null);
  const applyTimerRef = useRef(null);

  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeRole = roles[safeIndex] || null;
  const glowLeftPct = total > 1 && !reducedMotion ? 50 + (safeIndex - half) * 5 : 50;

  const pauseFor = useCallback((duration) => {
    setIsManualPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = window.setTimeout(() => {
      setIsManualPaused(false);
      pauseTimerRef.current = null;
    }, duration);
  }, []);

  const selectCenterIndex = useCallback(
    (nextIdx) => {
      if (total <= 0) return;
      if (!reducedMotion && performance.now() < glideUntilRef.current) {
        return;
      }
      const wrapped = ((nextIdx % total) + total) % total;
      if (!reducedMotion) {
        glideUntilRef.current = performance.now() + GLIDE_MS;
      }
      setSettledIndex(null);
      setActiveIndex(wrapped);
      setNavVersion((v) => v + 1);
      pauseFor(MANUAL_PAUSE_MS);
    },
    [pauseFor, reducedMotion, total]
  );

  const handleApply = (roleTitle, cardKey = null, e = null) => {
    onSelectCareer?.(roleTitle);

    if (!reducedMotion && cardKey && e?.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const hasCoords = e.clientX > 0 || e.clientY > 0;
      const x = hasCoords ? e.clientX - rect.left : rect.width / 2;
      const y = hasCoords ? e.clientY - rect.top : rect.height / 2;
      setRipple({ cardKey, x, y, id: Date.now() });
      if (rippleTimerRef.current) clearTimeout(rippleTimerRef.current);
      rippleTimerRef.current = window.setTimeout(() => setRipple(null), 280);
    }

    if (applyTimerRef.current) clearTimeout(applyTimerRef.current);
    const delayMs = !reducedMotion && cardKey ? 180 : 0;
    applyTimerRef.current = window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }, delayMs);
  };

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisChange = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  useEffect(() => {
    return () => {
      if (sceneTimerRef.current) clearTimeout(sceneTimerRef.current);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
      if (rippleTimerRef.current) clearTimeout(rippleTimerRef.current);
      if (applyTimerRef.current) clearTimeout(applyTimerRef.current);
      if (spotlightRafRef.current) window.cancelAnimationFrame(spotlightRafRef.current);
    };
  }, []);

  // Trigger scene draw-in ~400ms after card settles in the center
  useEffect(() => {
    if (sceneTimerRef.current) {
      clearTimeout(sceneTimerRef.current);
      sceneTimerRef.current = null;
    }

    if (reducedMotion) {
      prevSceneIndexRef.current = safeIndex;
      return undefined;
    }

    const isTransition = prevSceneIndexRef.current !== safeIndex;
    const delayMs = isTransition
      ? GLIDE_MS + SCENE_SETTLE_DELAY_MS
      : SCENE_SETTLE_DELAY_MS;

    sceneTimerRef.current = window.setTimeout(() => {
      prevSceneIndexRef.current = safeIndex;
      setSettledIndex(safeIndex);
      sceneTimerRef.current = null;
    }, delayMs);

    return () => {
      if (sceneTimerRef.current) {
        clearTimeout(sceneTimerRef.current);
        sceneTimerRef.current = null;
      }
    };
  }, [safeIndex, reducedMotion]);

  const shouldAutoAdvance =
    total > 1 &&
    !reducedMotion &&
    isInView &&
    isTabVisible &&
    !isHovered &&
    !isFocused &&
    !isTouching &&
    !isManualPaused;

  const isStagePaused =
    !isInView || !isTabVisible || isHovered || isFocused || isTouching || isManualPaused;

  useEffect(() => {
    if (!shouldAutoAdvance) return undefined;
    const timer = window.setInterval(() => {
      glideUntilRef.current = performance.now() + GLIDE_MS;
      setSettledIndex(null);
      setActiveIndex((prev) => (prev + 1) % total);
      setNavVersion((v) => v + 1);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [shouldAutoAdvance, total]);

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectCenterIndex(safeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectCenterIndex(safeIndex + 1);
    } else if (e.key === 'Enter' && e.target === stageRef.current && activeRole) {
      e.preventDefault();
      handleApply(activeRole.title, `card-${safeIndex}`);
    }
  };

  const handleTouchStart = (e) => {
    if (touchTimerRef.current) {
      clearTimeout(touchTimerRef.current);
      touchTimerRef.current = null;
    }
    setIsTouching(true);
    const t = e.touches[0];
    if (t) {
      touchStartRef.current = { x: t.clientX, y: t.clientY, active: true };
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartRef.current.active) {
      const t = e.changedTouches[0];
      if (t) {
        const dx = t.clientX - touchStartRef.current.x;
        const dy = t.clientY - touchStartRef.current.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          selectCenterIndex(dx < 0 ? safeIndex + 1 : safeIndex - 1);
        }
      }
      touchStartRef.current.active = false;
    }

    if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      setIsTouching(false);
      touchTimerRef.current = null;
    }, TOUCH_RESUME_MS);
  };

  const handleTouchCancel = () => {
    touchStartRef.current.active = false;
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    touchTimerRef.current = window.setTimeout(() => {
      setIsTouching(false);
      touchTimerRef.current = null;
    }, TOUCH_RESUME_MS);
  };

  const handleCenterPointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !canMouseHover()) return;
    const btn = e.currentTarget;
    const { clientX, clientY } = e;
    if (spotlightRafRef.current) window.cancelAnimationFrame(spotlightRafRef.current);
    spotlightRafRef.current = window.requestAnimationFrame(() => {
      spotlightRafRef.current = null;
      const rect = btn.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      btn.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      btn.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      btn.style.setProperty('--px', `${((0.5 - px) * 14).toFixed(1)}px`);
      btn.style.setProperty('--py', `${((0.5 - py) * 10).toFixed(1)}px`);
    });
  };

  const handleCenterPointerLeave = (e) => {
    const btn = e.currentTarget;
    btn.style.setProperty('--px', '0px');
    btn.style.setProperty('--py', '0px');
  };

  // Preserve CAREERS_CONTENT.title verbatim while underlining key word
  const renderHeading = () => {
    const title = CAREERS_CONTENT.title;
    const target = 'Future';
    const idx = title.indexOf(target);
    if (idx === -1) {
      return (
        <span className="relative inline-block">
          {title}
          <span
            aria-hidden="true"
            className={`careers-underline ${hasEnteredView ? 'is-drawn' : ''}`}
          />
        </span>
      );
    }
    return (
      <>
        {title.slice(0, idx)}
        <span className="relative inline-block">
          {target}
          <span
            aria-hidden="true"
            className={`careers-underline ${hasEnteredView ? 'is-drawn' : ''}`}
          />
        </span>
        {title.slice(idx + target.length)}
      </>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="careers"
      aria-labelledby="careers-heading"
      style={{ '--glow-x': `${glowLeftPct}%` }}
      className="careers-spotlight-section relative overflow-x-clip border-b border-[var(--border-light)] pt-20 sm:pt-24 pb-16 sm:pb-24"
    >
      {/* 1px Gradient Brass Top Hairline Separator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#B8935A]/65 to-transparent"
      />

      {/* Faint Light Blueprint Grid with Radial Mask */}
      <div
        aria-hidden="true"
        className="careers-light-grid pointer-events-none absolute inset-0"
      />

      {/* Soft Radial Brass Glow (~10% opacity) Behind Carousel Stage Shifting per Role */}
      <div
        aria-hidden="true"
        className="careers-stage-glow pointer-events-none absolute bottom-14 w-[820px] h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(184,147,90,0.10)_0%,transparent_72%)]"
      />

      <div className="container-editorial relative z-10">
        {/* Header & Primary Apply Now CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#F5F2EC]/90 border border-[var(--border-light)] rounded-full text-[11px] uppercase tracking-[0.18em] text-[#0E0F11] mb-4">
                <span
                  aria-hidden="true"
                  className="careers-spark-dot relative inline-block w-2 h-2 rounded-full bg-[var(--c-spark)]"
                />
                <span>Now building our team</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-[1px] bg-[#8F6E38]" aria-hidden="true" />
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#8F6E38] font-medium">
                  {CAREERS_CONTENT.eyebrow}
                </p>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-4">
                <h2 id="careers-heading" className="type-h2 text-[#0E0F11]">
                  {renderHeading()}
                </h2>
                <span className="inline-flex items-center px-3 py-1 bg-[#F5F2EC]/90 border border-[#8F6E38]/35 text-xs uppercase tracking-[0.16em] text-[#8F6E38] font-medium rounded-[2px] tabular-nums shrink-0">
                  {careerCount} career tracks
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <p className="type-lead text-[#4B4842] mb-4">{CAREERS_CONTENT.description}</p>
              {CAREERS_CONTENT.location && (
                <p className="inline-flex items-center gap-2 text-sm text-[#4B4842] font-medium">
                  <MapPin className="w-4 h-4 text-[#8F6E38] shrink-0" aria-hidden="true" />
                  <span>{CAREERS_CONTENT.location}</span>
                </p>
              )}
            </Reveal>
          </div>

          <Reveal delay={120} className="shrink-0">
            <button
              type="button"
              onClick={() => handleApply('General / Studio Application')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] font-medium text-sm sm:text-base tracking-wide rounded-[2px] transition-colors cursor-pointer"
            >
              Apply Now
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* 3D Spotlight Carousel Stage */}
        {total > 0 && (
          <div className="max-w-[1100px] mx-auto">
            <p aria-live="polite" className="sr-only">
              {activeRole ? `Role ${safeIndex + 1} of ${total}: ${activeRole.title}` : ''}
            </p>

            <div
              ref={stageRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Career roles"
              onKeyDown={handleStageKeyDown}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse' && canMouseHover()) setIsHovered(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setIsHovered(false);
              }}
              onFocus={(e) => {
                if (e.target.matches?.(':focus-visible')) setIsFocused(true);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setIsFocused(false);
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
              style={{ touchAction: 'pan-y', '--glide-ms': `${GLIDE_MS}ms` }}
              className={`careers-spot-stage relative h-[460px] md:h-[480px] lg:h-[500px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#B8935A] focus-visible:outline-offset-4 ${
                isStagePaused ? 'is-paused' : ''
              }`}
            >
              {/* Desktop Edge Arrow Buttons */}
              <CareerArrowButton
                direction="prev"
                onClick={() => selectCenterIndex(safeIndex - 1)}
                className="hidden md:inline-flex absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 z-20"
              />
              <CareerArrowButton
                direction="next"
                onClick={() => selectCenterIndex(safeIndex + 1)}
                className="hidden md:inline-flex absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 z-20"
              />

              {/* 7 Dark Role Cards with Custom Top Scenes */}
              {roles.map((role, idx) => {
                const offset = ((idx - safeIndex + total + half) % total) - half;
                const isCenter = offset === 0;
                const isSide = offset === -1 || offset === 1;
                const isVisible = isCenter || isSide;
                const isScenePlaying = isCenter && (reducedMotion || settledIndex === idx);
                const num = String(idx + 1).padStart(2, '0');
                const cardKey = `card-${idx}`;
                const qualifications = role.qualification
                  .split(',')
                  .map((q) => q.trim())
                  .filter(Boolean);
                const sceneMeta = ROLE_SCENES[role.title] || {};
                const SceneComponent = sceneMeta.Component;
                const capabilityTags = sceneMeta.tags || [];

                return (
                  <button
                    key={role.title}
                    type="button"
                    tabIndex={isCenter ? 0 : -1}
                    aria-hidden="false"
                    aria-label={isCenter ? `Apply for ${role.title}` : `Show ${role.title}`}
                    data-active={isCenter ? 'true' : 'false'}
                    data-visible={isVisible ? 'true' : 'false'}
                    data-offset={offset}
                    style={getCardPositionVars(offset)}
                    onClick={(e) => {
                      if (isCenter) {
                        handleApply(role.title, cardKey, e);
                      } else {
                        selectCenterIndex(idx);
                      }
                    }}
                    onPointerMove={isCenter ? handleCenterPointerMove : undefined}
                    onPointerLeave={isCenter ? handleCenterPointerLeave : undefined}
                    onPointerCancel={isCenter ? handleCenterPointerLeave : undefined}
                    className={`careers-spot-card w-[78vw] max-w-[310px] md:w-[300px] md:max-w-none lg:w-[340px] h-[420px] md:h-[440px] lg:h-[456px] text-left flex flex-col rounded-[2px] overflow-hidden cursor-pointer ${
                      isCenter ? 'is-active' : isSide ? 'is-side' : ''
                    } ${isScenePlaying ? 'is-scene-playing' : ''}`}
                  >
                    {/* 2px Brass Top Accent Line */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#B8935A] via-[#E3C58F]/75 to-transparent"
                    />

                    {/* Mouse-only Cursor Spotlight Lighting Both Scene & Card Copy */}
                    <span
                      aria-hidden="true"
                      className="careers-card-spotlight pointer-events-none absolute inset-0 z-10"
                    />

                    {/* Brass Click Ripple */}
                    {ripple && ripple.cardKey === cardKey && (
                      <span
                        key={ripple.id}
                        aria-hidden="true"
                        className="careers-ripple z-30"
                        style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
                      />
                    )}

                    {/* Top Technical Role Illustration Scene */}
                    <div
                      aria-hidden="true"
                      className="relative w-full h-[168px] md:h-[180px] lg:h-[190px] shrink-0 overflow-hidden bg-gradient-to-b from-[#0E0F11] to-[#16181C] border-b border-[var(--c-line-brass)]"
                    >
                      <div className="careers-scene-grid pointer-events-none absolute -inset-3" />

                      {/* Corner Technical Drawing Ticks */}
                      <span className="pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l border-[#B8935A]/60" />
                      <span className="pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r border-[#B8935A]/60" />
                      <span className="pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#B8935A]/60" />
                      <span className="pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#B8935A]/60" />

                      {SceneComponent && (
                        <div className="careers-scene-canvas relative w-full h-full">
                          <SceneComponent />
                        </div>
                      )}
                    </div>

                    {/* Card Text & Badges Body */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between gap-2.5 p-4 sm:p-5 pb-10 min-h-0">
                      <div className="careers-card-head">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-medium tracking-[0.2em] text-[#B8935A] tabular-nums">
                            {num}
                          </span>
                          <ArrowUpRight
                            className="careers-card-arrow w-4 h-4 text-[#B8935A] shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-display text-lg sm:text-xl text-[#F5F2EC] leading-snug">
                          {role.title}
                        </h3>
                      </div>

                      <div className="mt-auto space-y-2">
                        <div className="flex flex-wrap gap-1.5">
                          {qualifications.map((chip) => (
                            <span
                              key={chip}
                              className="text-[11px] px-2 py-0.5 bg-[#0E0F11] border border-[#F5F2EC]/[0.16] text-[#D8D3C8] rounded-[2px]"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>

                        {capabilityTags.length > 0 && (
                          <div className="pt-2 border-t border-[var(--c-line)] flex flex-wrap gap-1.5">
                            {capabilityTags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 bg-[#0E0F11] border border-[var(--c-line-brass)] text-[#D8D3C8] rounded-[2px]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Hover / Focus Slide-Up Footer Strip */}
                    <div
                      aria-hidden="true"
                      className="careers-card-footer pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 px-4 sm:px-5 bg-[#111317]/95 border-t border-[var(--c-line-brass)] flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#E3C58F]"
                    >
                      <span>Apply for this role</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B8935A]" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Thin Brass Auto-Advance Progress Line */}
            {total > 1 && !reducedMotion && (
              <div
                aria-hidden="true"
                className="mx-auto max-w-[340px] h-[2px] bg-[#0E0F11]/12 rounded-full overflow-hidden mb-4"
              >
                <div
                  key={`${safeIndex}-${navVersion}`}
                  className="careers-progress-bar h-full w-full bg-[#B8935A]"
                  style={{
                    animationDuration: `${AUTO_ADVANCE_MS}ms`,
                    animationPlayState: shouldAutoAdvance ? 'running' : 'paused',
                  }}
                />
              </div>
            )}

            {/* Bottom Controls: Mobile Arrows + 7 Role Dots */}
            <div className="flex items-center justify-center gap-2">
              <CareerArrowButton
                direction="prev"
                onClick={() => selectCenterIndex(safeIndex - 1)}
                className="md:hidden inline-flex shrink-0"
              />

              <div className="flex items-center justify-center gap-0.5 flex-wrap">
                {roles.map((role, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={role.title}
                      type="button"
                      onClick={() => selectCenterIndex(idx)}
                      aria-label={`View role ${idx + 1}: ${role.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="inline-flex items-center justify-center w-11 h-11 group cursor-pointer"
                    >
                      <span
                        className={`block h-[2px] transition-all duration-300 ${
                          isActive
                            ? 'w-6 bg-[#B8935A]'
                            : 'w-2.5 bg-[#0E0F11]/25 group-hover:bg-[#0E0F11]/55'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <CareerArrowButton
                direction="next"
                onClick={() => selectCenterIndex(safeIndex + 1)}
                className="md:hidden inline-flex shrink-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
