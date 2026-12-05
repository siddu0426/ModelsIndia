import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { YOUTUBE_CONFIG } from '../data/siteContent';
import { usePrefersReducedMotion } from '../hooks/useInView';
import Reveal from './Reveal';

/**
 * Extracts a clean 11-character YouTube video ID whether the user provides
 * an ID directly (`ymiIcr43Yxc`) or a full share/watch URL.
 */
function parseYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : trimmed;
}

function getThumbnailUrl(videoId, quality = 'hqdefault') {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

function canMouseHover() {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

let ytApiPromise = null;

/**
 * Loads the YouTube IFrame Player API script once across mounts (StrictMode-safe).
 */
function loadYouTubeAPI() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    const prevReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      }
    };

    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function SlideThumbnail({
  videoId,
  title,
  showPlayFallback,
  onManualPlay,
  className = '',
}) {
  const [quality, setQuality] = useState('maxresdefault');

  return (
    <div className={`relative w-full h-full ${className}`}>
      <img
        src={getThumbnailUrl(videoId, quality)}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={() => {
          if (quality !== 'hqdefault') setQuality('hqdefault');
        }}
        className="img-zoom w-full h-full object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0F11]/60 via-transparent to-[#0E0F11]/25"
      />

      {showPlayFallback && (
        <button
          type="button"
          onClick={onManualPlay}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-none cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#B8935A] group-hover:bg-[#C9A46C] text-[#0E0F11] shadow-xl transition-transform duration-300 group-hover:scale-105">
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * Autoplaying 16:9 YouTube Carousel ("See Our Work in Motion").
 * Lazily mounts YT.Player only for the active slide once ~50% in viewport,
 * starts muted for iOS Safari / Android Chrome autoplay compatibility, and auto-advances.
 */
export default function VideoShowcase() {
  const reducedMotion = usePrefersReducedMotion();

  const slides = useMemo(() => {
    const featured = YOUTUBE_CONFIG.featuredVideo
      ? [
          {
            id: parseYouTubeId(YOUTUBE_CONFIG.featuredVideo.id),
            title: YOUTUBE_CONFIG.featuredVideo.title,
            caption: YOUTUBE_CONFIG.featuredVideo.caption || 'Featured Studio Reel',
            description: YOUTUBE_CONFIG.featuredVideo.description,
            points: YOUTUBE_CONFIG.featuredVideo.points,
            tags: YOUTUBE_CONFIG.featuredVideo.tags,
          },
        ]
      : [];
    const extra = (YOUTUBE_CONFIG.additionalVideos || []).map((vid) => ({
      id: parseYouTubeId(vid.id),
      title: vid.title,
      caption: vid.duration ? `Studio Clip · ${vid.duration}` : 'Studio Film',
      duration: vid.duration,
      description: vid.description,
      points: vid.points,
      tags: vid.tags,
    }));
    return [...featured, ...extra];
  }, []);

  const hasFeatured = Boolean(YOUTUBE_CONFIG.featuredVideo);
  const additionalVideos = YOUTUBE_CONFIG.additionalVideos || [];
  const hasMultiple = slides.length > 1;
  const intervalMs = YOUTUBE_CONFIG.autoAdvanceMs || 5000;

  const [activeIndex, setActiveIndex] = useState(0);
  const [navVersion, setNavVersion] = useState(0);
  const [playerRetryKey, setPlayerRetryKey] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  // Keep auto-rotation enabled even under prefers-reduced-motion (only slide animation becomes instant)
  const [autoRotateUser, setAutoRotateUser] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const carouselRef = useRef(null);
  const playerContainerRef = useRef(null);
  const playerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchGraceTimerRef = useRef(null);
  const isInViewRef = useRef(isInView);
  const isMutedRef = useRef(isMuted);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];
  const autoRotateEnabled = hasMultiple && autoRotateUser;

  useEffect(() => {
    isInViewRef.current = isInView;
  }, [isInView]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Clean up touch grace timer on unmount
  useEffect(() => {
    return () => {
      if (touchGraceTimerRef.current) {
        clearTimeout(touchGraceTimerRef.current);
      }
    };
  }, []);

  // Observe >= 50% viewport visibility for lazy mount & play/pause
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);
        if (visible) {
          setHasEntered(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause auto-advance when browser tab is hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Mount & destroy active slide's YT.Player cleanly once section has entered viewport.
  // Keep player mounted behind fallback overlay when autoplayBlocked=true so a single tap
  // can call playVideo() directly inside the user-gesture click handler.
  useEffect(() => {
    if (!hasEntered || !activeSlide?.id) return;
    const container = playerContainerRef.current;
    if (!container) return;

    let cancelled = false;
    let playerInstance = null;
    let fallbackTimer = null;
    let retryTimer = null;
    let retryCount = 0;
    let hasReachedPlaying = false;

    const scheduleFallbackTimer = () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      fallbackTimer = window.setTimeout(() => {
        if (cancelled || hasReachedPlaying || !isInViewRef.current) return;
        setAutoplayBlocked(true);
      }, 2500);
    };

    if (isInViewRef.current) {
      scheduleFallbackTimer();
    }

    loadYouTubeAPI()
      .then((YT) => {
        if (cancelled || !playerContainerRef.current) return;

        // Imperatively create a child node so YT.Player replacing it never
        // conflicts with React DOM reconciliation on unmount or slide change.
        const mountEl = document.createElement('div');
        mountEl.className = 'w-full h-full';
        playerContainerRef.current.innerHTML = '';
        playerContainerRef.current.appendChild(mountEl);

        playerInstance = new YT.Player(mountEl, {
          host: 'https://www.youtube-nocookie.com',
          videoId: activeSlide.id,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            mute: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            controls: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;

              const iframe = event.target.getIframe?.();
              if (iframe) {
                iframe.setAttribute(
                  'allow',
                  'autoplay; encrypted-media; picture-in-picture; fullscreen'
                );
                iframe.setAttribute('playsinline', '');
              }

              // Always mute before playVideo() inside onReady for iOS Safari / Android Chrome
              event.target.mute();
              if (isInViewRef.current) {
                event.target.playVideo();
                if (!hasReachedPlaying) {
                  scheduleFallbackTimer();
                }
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;

              // YT.PlayerState.PLAYING === 1
              if (event.data === 1) {
                hasReachedPlaying = true;
                if (fallbackTimer) {
                  clearTimeout(fallbackTimer);
                  fallbackTimer = null;
                }
                if (retryTimer) {
                  clearTimeout(retryTimer);
                  retryTimer = null;
                }
                setAutoplayBlocked(false);
                if (!isMutedRef.current && typeof event.target.unMute === 'function') {
                  try {
                    event.target.unMute();
                  } catch {
                    // Keep playing muted if unMute fails
                  }
                }
                return;
              }

              // UNSTARTED (-1) or CUED (5): retry mute() + playVideo() up to twice
              if (
                (event.data === -1 || event.data === 5) &&
                isInViewRef.current &&
                !hasReachedPlaying &&
                retryCount < 2
              ) {
                retryCount += 1;
                if (retryTimer) clearTimeout(retryTimer);
                retryTimer = window.setTimeout(() => {
                  if (cancelled || hasReachedPlaying || !isInViewRef.current) return;
                  try {
                    event.target.mute();
                    event.target.playVideo();
                  } catch {
                    // Ignore transient API errors
                  }
                }, 400);
              }
            },
            onError: () => {
              if (cancelled) return;
              if (fallbackTimer) {
                clearTimeout(fallbackTimer);
                fallbackTimer = null;
              }
              playerRef.current = null;
              setAutoplayBlocked(true);
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          playerRef.current = null;
          setAutoplayBlocked(true);
        }
      });

    return () => {
      cancelled = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (playerInstance && typeof playerInstance.destroy === 'function') {
        try {
          playerInstance.destroy();
        } catch {
          // Ignore destroy errors during teardown
        }
      }
      playerRef.current = null;
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [hasEntered, safeIndex, activeSlide?.id, playerRetryKey]);

  // Play/pause active player when section enters/leaves viewport
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    try {
      if (isInView && !autoplayBlocked) {
        if (typeof player.mute === 'function' && isMutedRef.current) {
          player.mute();
        }
        if (typeof player.playVideo === 'function') player.playVideo();
      } else if (typeof player.pauseVideo === 'function') {
        player.pauseVideo();
      }
    } catch {
      // Ignore if player not yet ready
    }
  }, [isInView, autoplayBlocked]);

  // If hovered by mouse and pointer moves from a child iframe out onto the page,
  // clear hover state cleanly without relying solely on parent pointerleave.
  useEffect(() => {
    if (!isHovered) return;
    const onDocPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = carouselRef.current?.getBoundingClientRect();
      if (!rect) return;
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        setIsHovered(false);
      }
    };
    document.addEventListener('pointermove', onDocPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onDocPointerMove);
  }, [isHovered]);

  // Auto-advance timer (pauses when off-screen, hovered by mouse, keyboard-focused, touching, or tab hidden)
  const shouldAutoAdvance =
    autoRotateEnabled &&
    isInView &&
    !isHovered &&
    !isFocused &&
    !isTouching &&
    isTabVisible;

  useEffect(() => {
    if (!shouldAutoAdvance) return;

    const timer = window.setInterval(() => {
      setAutoplayBlocked(false);
      setActiveIndex((i) => (i + 1) % slides.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [shouldAutoAdvance, intervalMs, slides.length, navVersion]);

  const goToSlide = (nextIdx) => {
    if (slides.length === 0) return;
    const wrapped = (nextIdx + slides.length) % slides.length;
    setAutoplayBlocked(false);
    setActiveIndex(wrapped);
    setNavVersion((v) => v + 1);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const player = playerRef.current;
    if (player) {
      try {
        if (nextMuted && typeof player.mute === 'function') {
          player.mute();
        } else if (!nextMuted && typeof player.unMute === 'function') {
          player.unMute();
        }
      } catch {
        // Ignore if player not ready
      }
    }
  };

  // Direct click handler preserving iOS Safari / Android Chrome user-gesture token
  const handleManualPlay = () => {
    setHasEntered(true);
    setAutoplayBlocked(false);
    const player = playerRef.current;
    if (player && typeof player.playVideo === 'function') {
      try {
        player.playVideo();
        return;
      } catch {
        // Fall through to player remount if instance errored
      }
    }
    setPlayerRetryKey((k) => k + 1);
  };

  const handleKeyDown = (e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(safeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(safeIndex + 1);
    }
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse' && canMouseHover()) {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = carouselRef.current?.getBoundingClientRect();
    if (
      rect &&
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      // Pointer moved into child YouTube iframe inside the carousel; doc pointermove handles exit
      return;
    }
    setIsHovered(false);
  };

  const handleTouchStart = (e) => {
    if (touchGraceTimerRef.current) {
      clearTimeout(touchGraceTimerRef.current);
      touchGraceTimerRef.current = null;
    }
    setIsTouching(true);
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const finishTouchWithGrace = () => {
    if (touchGraceTimerRef.current) {
      clearTimeout(touchGraceTimerRef.current);
    }
    touchGraceTimerRef.current = window.setTimeout(() => {
      setIsTouching(false);
      touchGraceTimerRef.current = null;
    }, 1500);
  };

  const handleTouchEnd = (e) => {
    if (hasMultiple && touchStartXRef.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
      const delta = touchStartXRef.current - endX;
      if (Math.abs(delta) > 40) {
        if (delta > 0) goToSlide(safeIndex + 1);
        else goToSlide(safeIndex - 1);
      }
    }
    touchStartXRef.current = null;
    finishTouchWithGrace();
  };

  const handleTouchCancel = () => {
    touchStartXRef.current = null;
    finishTouchWithGrace();
  };

  return (
    <section
      id="motion"
      aria-labelledby="video-section-heading"
      className="section-dark section-pad border-t border-[var(--border-dark)]"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
                {YOUTUBE_CONFIG.eyebrow}
              </p>
            </div>
            <h2 id="video-section-heading" className="type-h2 text-[#F5F2EC] mb-4">
              {YOUTUBE_CONFIG.heading}
            </h2>
            <p className="type-lead text-[#B3AEA4]">{YOUTUBE_CONFIG.supportingText}</p>
          </Reveal>

          <Reveal delay={80}>
            <a
              href={YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[var(--border-dark)] hover:border-[#B8935A] text-sm text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors shrink-0"
            >
              <span>{YOUTUBE_CONFIG.channelLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Screen-Reader Ordered Slide Descriptions */}
        <ol className="sr-only">
          {slides.map((slide, idx) => (
            <li key={`sr-${idx}`}>
              <span>
                {slide.caption}: {slide.title}.
              </span>
              {slide.description ? <span> {slide.description}</span> : null}
              {slide.points?.length ? <span> Key points: {slide.points.join('; ')}.</span> : null}
              {slide.tags?.length ? <span> Tags: {slide.tags.join(', ')}.</span> : null}
            </li>
          ))}
        </ol>

        {/* Split Layout: 50% Video Carousel (Left) + 50% Synchronized Info Panel (Right) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* LEFT HALF: 16:9 Autoplaying YouTube Carousel + Controls Bar */}
            <div className="min-w-0">
              <div
                ref={carouselRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="Studio films"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onFocus={(e) => {
                  // Pause only for keyboard focus (:focus-visible), never on touch taps
                  if (e.target.matches?.(':focus-visible')) {
                    setIsFocused(true);
                  }
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setIsFocused(false);
                  }
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
                className="relative w-full aspect-video bg-[#16181C] border border-[var(--border-dark)] rounded-[2px] overflow-hidden shadow-2xl focus-visible:outline-none"
              >
                {/* Horizontal Flex Track */}
                <div
                  className="flex h-full w-full"
                  style={{
                    transform: `translate3d(-${safeIndex * 100}%, 0, 0)`,
                    transition: reducedMotion
                      ? 'none'
                      : 'transform 700ms var(--ease-editorial)',
                  }}
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === safeIndex;
                    const mountLivePlayer = isActive && hasEntered;

                    return (
                      <div
                        key={idx}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${idx + 1} of ${slides.length}`}
                        className="relative w-full h-full shrink-0 bg-[#16181C]"
                      >
                        {mountLivePlayer ? (
                          <div className="relative w-full h-full">
                            <div ref={playerContainerRef} className="w-full h-full" />

                            {autoplayBlocked ? (
                              <SlideThumbnail
                                videoId={slide.id}
                                title={slide.title}
                                showPlayFallback
                                onManualPlay={handleManualPlay}
                                className="absolute inset-0 z-10"
                              />
                            ) : (
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E0F11]/65 via-transparent to-transparent"
                              />
                            )}
                          </div>
                        ) : (
                          <SlideThumbnail
                            videoId={slide.id}
                            title={slide.title}
                            showPlayFallback={false}
                            onManualPlay={handleManualPlay}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mute / Unmute Toggle */}
                {hasEntered && !autoplayBlocked && (
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    aria-pressed={!isMuted}
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3 bg-[#0E0F11]/85 hover:bg-[#B8935A] text-[#B8935A] hover:text-[#0E0F11] border border-[#B8935A]/60 rounded-[2px] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Sound On</span>
                      </>
                    )}
                  </button>
                )}

                {/* Prev / Next Carousel Arrows (overlaid on sm+ screens; in bar below on mobile) */}
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToSlide(safeIndex - 1)}
                      aria-label="Previous video"
                      className="hidden sm:inline-flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#0E0F11]/80 hover:bg-[#B8935A] text-[#F5F2EC] hover:text-[#0E0F11] border border-[var(--border-dark)] hover:border-[#B8935A] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(safeIndex + 1)}
                      aria-label="Next video"
                      className="hidden sm:inline-flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-[#0E0F11]/80 hover:bg-[#B8935A] text-[#F5F2EC] hover:text-[#0E0F11] border border-[var(--border-dark)] hover:border-[#B8935A] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Carousel Controls Bar: Auto-rotation Toggle + Dot Indicators + Mobile Arrows */}
              {hasMultiple && (
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goToSlide(safeIndex - 1)}
                      aria-label="Previous video"
                      className="sm:hidden inline-flex items-center justify-center w-11 h-11 bg-[#16181C] border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoRotateUser((prev) => !prev)}
                      aria-label={
                        autoRotateUser
                          ? 'Pause automatic slide rotation'
                          : 'Resume automatic slide rotation'
                      }
                      aria-pressed={!autoRotateUser}
                      className="inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-3.5 bg-[#16181C] border border-[var(--border-dark)] hover:border-[#B8935A] text-xs uppercase tracking-[0.14em] text-[#B3AEA4] hover:text-[#B8935A] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {autoRotateEnabled ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#B8935A]" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#B8935A]" aria-hidden="true" />
                          <span>Auto</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-0.5 sm:gap-1 order-last sm:order-none w-full sm:w-auto">
                    {slides.map((slide, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`View film ${idx + 1}: ${slide.title}`}
                        aria-current={idx === safeIndex ? 'true' : undefined}
                        className="inline-flex items-center justify-center w-11 h-11 group cursor-pointer"
                      >
                        <span
                          className={`block h-[2px] transition-all duration-300 ${
                            idx === safeIndex
                              ? 'w-7 bg-[#B8935A]'
                              : 'w-3 bg-[#F5F2EC]/30 group-hover:bg-[#F5F2EC]/60'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs tracking-[0.18em] text-[#B3AEA4] tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => goToSlide(safeIndex + 1)}
                      aria-label="Next video"
                      className="sm:hidden inline-flex items-center justify-center w-11 h-11 bg-[#16181C] border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT HALF: Synchronized Slide Details Panel (CSS-grid height lock prevents jumps) */}
            <div aria-live="off" className="min-w-0 flex flex-col justify-between lg:min-h-[360px]">
              <div className="grid">
                {/* Invisible Height-Lock Sizer across all slides so panel never jumps */}
                {slides.map((slide, idx) => {
                  const sizerNum = `${String(idx + 1).padStart(2, '0')} / ${String(
                    slides.length
                  ).padStart(2, '0')}`;
                  return (
                    <div
                      key={`sizer-${idx}`}
                      aria-hidden="true"
                      className="col-start-1 row-start-1 invisible pointer-events-none select-none flex flex-col justify-between gap-5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="inline-block w-5 h-[1px] shrink-0" />
                            <p className="text-xs uppercase tracking-[0.18em] font-medium truncate">
                              {slide.caption}
                            </p>
                          </div>
                          <span className="text-xs tracking-[0.18em] tabular-nums shrink-0">
                            {sizerNum}
                          </span>
                        </div>
                        <p className="type-h3 mb-3">{slide.title}</p>
                        {slide.description && <p className="type-body mb-5">{slide.description}</p>}
                        {slide.points?.length > 0 && (
                          <ul className="space-y-2.5 mb-5">
                            {slide.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed">
                                <span className="inline-block w-1.5 h-1.5 mt-2 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {slide.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-5">
                            {slide.tags.map((tag) => (
                              <span key={tag} className="text-xs px-3 py-1 border">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="pt-1">
                        <span className="inline-flex items-center min-h-[44px] px-5 border text-sm">
                          Discuss a similar project
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Visible Animated Active Slide Panel */}
                {activeSlide && (
                  <div
                    key={safeIndex}
                    className={`col-start-1 row-start-1 flex flex-col justify-between gap-5 ${
                      reducedMotion ? '' : 'video-panel-enter'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="inline-block w-5 h-[1px] bg-[#B8935A] shrink-0" aria-hidden="true" />
                          <p className="text-xs uppercase tracking-[0.18em] text-[#B8935A] font-medium truncate">
                            {activeSlide.caption}
                          </p>
                        </div>
                        <span className="text-xs tracking-[0.18em] text-[#B3AEA4] tabular-nums shrink-0">
                          {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="type-h3 text-[#F5F2EC] mb-3">{activeSlide.title}</h3>

                      {activeSlide.description && (
                        <p className="type-body text-[#B3AEA4] mb-5">{activeSlide.description}</p>
                      )}

                      {activeSlide.points?.length > 0 && (
                        <ul className="space-y-2.5 mb-5">
                          {activeSlide.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-3 text-sm text-[#F5F2EC]/90 leading-relaxed"
                            >
                              <span
                                className="inline-block w-1.5 h-1.5 bg-[#B8935A] mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeSlide.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-5">
                          {activeSlide.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1 bg-[#16181C] border border-[var(--border-dark)] text-[#B3AEA4] rounded-[2px]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-1">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[var(--border-dark)] hover:border-[#B8935A] text-sm text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors"
                      >
                        <span>Discuss a similar project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Thin Brass Auto-Advance Progress Line */}
              {hasMultiple && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="mt-5 h-[1px] w-full bg-[var(--border-dark)] overflow-hidden"
                >
                  {autoRotateEnabled && (
                    <div
                      key={`${safeIndex}-${navVersion}`}
                      className="video-progress-bar h-full w-full bg-[#B8935A]"
                      style={{
                        animationDuration: `${intervalMs}ms`,
                        animationPlayState: shouldAutoAdvance ? 'running' : 'paused',
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Optional Row of Additional Video Thumbnails */}
        {additionalVideos.length > 0 && (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6 ${
              additionalVideos.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {additionalVideos.map((vid, idx) => {
              const vidId = parseYouTubeId(vid.id);
              const slideIdx = hasFeatured ? idx + 1 : idx;
              const isCurrent = safeIndex === slideIdx;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToSlide(slideIdx)}
                  className={`group flex items-center gap-4 p-3 text-left bg-[#16181C] border rounded-[2px] transition-colors min-h-[76px] cursor-pointer ${
                    isCurrent
                      ? 'border-[#B8935A]'
                      : 'border-[var(--border-dark)] hover:border-[#B8935A]/60'
                  }`}
                >
                  <div className="relative w-28 aspect-video shrink-0 overflow-hidden bg-[#0E0F11] rounded-[2px]">
                    <img
                      src={getThumbnailUrl(vidId, 'hqdefault')}
                      alt={vid.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#0E0F11]/35">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#B8935A] text-[#0E0F11]">
                        <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#F5F2EC] group-hover:text-[#B8935A] transition-colors line-clamp-2">
                      {vid.title}
                    </p>
                    {vid.duration && (
                      <p className="text-xs text-[#B3AEA4] mt-1 tabular-nums">{vid.duration}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
