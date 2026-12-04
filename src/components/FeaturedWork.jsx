import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Images } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/siteContent';
import Reveal from './Reveal';
import ProjectImage from './ProjectImage';
import ProjectLightbox from './ProjectLightbox';

const GALLERY_ROWS = 1;
const GALLERY_GAP = 20;
const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));

function getScrollBehavior() {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'auto' : 'smooth';
}

function GalleryArrowButton({ direction, disabled, onClick, className = '' }) {
  const isPrev = direction === 'prev';
  const Icon = isPrev ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? 'Previous projects' : 'Next projects'}
      className={`items-center justify-center w-12 h-12 min-w-[44px] min-h-[44px] rounded-full bg-[#F5F2EC]/95 text-[#0E0F11] border border-[var(--border-light)] shadow-sm transition-colors duration-200 hover:bg-[#B8935A] hover:border-[#B8935A] focus-visible:outline-2 focus-visible:outline-[#B8935A] focus-visible:outline-offset-3 cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${className}`}
    >
      <Icon className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

/**
 * Featured Work ("Selected Commissions"):
 * Filterable portfolio across 6 categories with fixed tab order,
 * compact horizontally scrolling gallery (up to 2 rows), and swipeable lightbox.
 */
export default function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [scrollState, setScrollState] = useState({
    canScrollLeft: false,
    canScrollRight: false,
    progress: 0,
  });
  const tabRefs = useRef({});
  const scrollerRef = useRef(null);
  const rafRef = useRef(null);

  const tabs = useMemo(
    () => [
      { key: 'all', label: 'All', fullName: 'All Projects' },
      ...CATEGORIES,
    ],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeTabMeta = CATEGORY_MAP[activeCategory];
  const resultText =
    activeCategory === 'all'
      ? 'Showing all projects'
      : activeTabMeta?.fullName || activeCategory;

  const selectedIndex = filteredProjects.findIndex((p) => p.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;
  const hasOverflow = scrollState.canScrollLeft || scrollState.canScrollRight;
  const normalizedRows = GALLERY_ROWS === 1 ? 1 : 2;

  const measureScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const overflows = maxScroll > 2;
    const canScrollLeft = overflows && scrollLeft > 2;
    const canScrollRight = overflows && scrollLeft < maxScroll - 2;
    const progress = overflows
      ? scrollLeft >= maxScroll - 2
        ? 1
        : Math.min(1, Math.max(0, scrollLeft / maxScroll))
      : 0;

    setScrollState((prev) =>
      prev.canScrollLeft === canScrollLeft &&
        prev.canScrollRight === canScrollRight &&
        Math.abs(prev.progress - progress) < 0.002
        ? prev
        : { canScrollLeft, canScrollRight, progress }
    );
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        measureScroll();
      });
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    const ro = new ResizeObserver(() => measureScroll());
    ro.observe(el);

    const initId = window.requestAnimationFrame(measureScroll);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      ro.disconnect();
      window.cancelAnimationFrame(initId);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [measureScroll, filteredProjects.length]);

  const scrollGalleryByPage = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * (el.clientWidth + GALLERY_GAP),
      behavior: getScrollBehavior(),
    });
  };

  const handleScrollerKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const firstCard = el.querySelector('.work-gallery-card');
    const colWidth = firstCard ? firstCard.getBoundingClientRect().width : el.clientWidth;
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    el.scrollBy({
      left: dir * (colWidth + GALLERY_GAP),
      behavior: getScrollBehavior(),
    });
  };

  const handleSelectCategory = (key) => {
    setActiveCategory(key);
    setSelectedId(null);
    const behavior = getScrollBehavior();
    tabRefs.current[key]?.scrollIntoView({ behavior, inline: 'center', block: 'nearest' });
    scrollerRef.current?.scrollTo({ left: 0, behavior });
  };

  const handlePrevProject = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIdx].id);
  };

  const handleNextProject = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIdx].id);
  };

  return (
    <section id="work" className="section-light section-pad">
      <div className="container-editorial">
        {/* Section Header */}
        <Reveal className="max-w-xl mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#4B4842] font-medium">
              Selected Commissions
            </p>
          </div>
          <h2 className="type-h2 text-[#0E0F11]">
            Built to be inspected from six inches away.
          </h2>
        </Reveal>

        {/* Filter Tabs Row (horizontally scrollable snap strip on mobile, wraps on desktop) */}
        <div className="mb-10 sm:mb-12">
          <div
            role="group"
            aria-label="Filter projects by sector"
            className="work-tabs-scroll no-scrollbar flex flex-nowrap lg:flex-wrap items-center gap-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-3 lg:px-0 -mx-3 lg:mx-0 pb-1 lg:pb-0"
          >
            {tabs.map((tab) => {
              const isActive = tab.key === activeCategory;
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[tab.key] = el;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(tab.key)}
                  className={`snap-center shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-4.5 text-xs sm:text-sm tracking-wide rounded-[2px] border transition-colors duration-200 cursor-pointer whitespace-nowrap ${isActive
                    ? 'bg-[#B8935A] text-[#0E0F11] border-[#B8935A] font-medium'
                    : 'bg-transparent text-[#0E0F11] border-[var(--border-light)] hover:border-[#0E0F11]'
                    }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-4 text-xs sm:text-sm tracking-wide text-[#4B4842]"
          >
            {resultText}
          </p>
        </div>

        {/* Empty State Guard */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white border border-[var(--border-light)] rounded-[2px]">
            <p className="font-display text-2xl text-[#0E0F11] mb-2">
              No projects found in this category.
            </p>
            <p className="text-sm text-[#4B4842] mb-6">
              Select another sector or return to the full portfolio.
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] text-sm font-medium rounded-[2px] transition-colors cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          /* Horizontally Scrolling Multi-Row Gallery */
          <div>
            <div className="relative">
              {hasOverflow && (
                <>
                  <GalleryArrowButton
                    direction="prev"
                    disabled={!scrollState.canScrollLeft}
                    onClick={() => scrollGalleryByPage(-1)}
                    className="hidden sm:inline-flex absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 z-10"
                  />
                  <GalleryArrowButton
                    direction="next"
                    disabled={!scrollState.canScrollRight}
                    onClick={() => scrollGalleryByPage(1)}
                    className="hidden sm:inline-flex absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 z-10"
                  />
                </>
              )}

              <div
                ref={scrollerRef}
                tabIndex={0}
                role="region"
                aria-label="Project gallery"
                onKeyDown={handleScrollerKeyDown}
                style={{ '--gallery-rows': normalizedRows }}
                data-le-2={filteredProjects.length <= 2 ? 'true' : 'false'}
                data-le-3={filteredProjects.length <= 3 ? 'true' : 'false'}
                data-le-4={filteredProjects.length <= 4 ? 'true' : 'false'}
                data-fade-left={scrollState.canScrollLeft ? 'true' : 'false'}
                data-fade-right={scrollState.canScrollRight ? 'true' : 'false'}
                className="work-gallery-scroller pt-1.5 -mt-1.5 pb-1 -mb-1 focus-visible:outline-2 focus-visible:outline-[#B8935A] focus-visible:outline-offset-4"
              >
                {filteredProjects.map((project) => {
                  const catLabel = CATEGORY_MAP[project.category]?.label || project.category;
                  const photoCount = project.images?.length || (project.coverImage ? 1 : 0);
                  const hasTopMeta = Boolean(project.location || project.scale);
                  const hasFooterMeta = Boolean(project.client || project.year);

                  return (
                    <article
                      key={project.id}
                      className="work-gallery-card work-card-enter group card-lift h-full flex flex-col bg-white border border-[var(--border-light)] hover:border-[#0E0F11]/40 rounded-[2px] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(project.id)}
                        className="text-left flex-1 flex flex-col focus-visible:outline-none cursor-pointer"
                        aria-label={`Inspect ${project.title} scale model details`}
                      >
                        <div className="relative w-full aspect-[16/11] overflow-hidden bg-[#EBE6DC]">
                          <ProjectImage
                            src={project.coverImage}
                            alt={`${project.title} — ${catLabel} scale model${project.location ? ` (${project.location})` : ''
                              }`}
                            title={project.title}
                            category={catLabel}
                            imgClassName={`img-zoom ${project.imagePosition || ''}`}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#0E0F11]/55 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity pointer-events-none"
                          />
                          <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#0E0F11]/85 text-[#F5F2EC] text-[11px] uppercase tracking-[0.16em] rounded-[2px]">
                            {catLabel}
                          </div>

                          {photoCount > 1 && (
                            <div
                              className="absolute top-3.5 right-3.5 inline-flex items-center p-1.5 bg-[#0E0F11]/85 text-[#F5F2EC] rounded-[2px]"
                              aria-label="Multiple gallery photos available"
                            >
                              <Images className="w-3.5 h-3.5 text-[#B8935A]" aria-hidden="true" />
                            </div>
                          )}

                          <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0E0F11]/85 text-[#F5F2EC] text-[11px] uppercase tracking-[0.14em] rounded-[2px] opacity-90 group-hover:bg-[#B8935A] group-hover:text-[#0E0F11] transition-colors">
                            <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect</span>
                          </div>
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                          <div>
                            {hasTopMeta && (
                              <div className="flex items-center justify-between gap-2 text-xs text-[#5E5A52] mb-2">
                                {project.location ? (
                                  <span className="truncate">{project.location}</span>
                                ) : (
                                  <span />
                                )}
                                {project.scale && (
                                  <span className="font-medium text-[#0E0F11] shrink-0">
                                    Scale {project.scale}
                                  </span>
                                )}
                              </div>
                            )}
                            <h3 className="type-h3 text-[#0E0F11] group-hover:text-[#7A5B2B] transition-colors mb-2">
                              {project.title}
                            </h3>
                            {project.shortDescription && (
                              <p className="text-sm text-[#4B4842] line-clamp-2 leading-relaxed">
                                {project.shortDescription}
                              </p>
                            )}
                          </div>

                          {hasFooterMeta && (
                            <div className="pt-3 border-t border-[var(--border-light)] flex items-center justify-between text-xs text-[#4B4842]">
                              {project.client ? (
                                <span className="truncate pr-2">{project.client}</span>
                              ) : (
                                <span />
                              )}
                              {project.year && <span className="shrink-0">{project.year}</span>}
                            </div>
                          )}
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>

            {hasOverflow && (
              <div className="mt-6 flex items-center justify-center sm:justify-start gap-4 sm:gap-6">
                <div className="flex-1 sm:max-w-md flex items-center">
                  <div
                    className="flex-1 h-[2px] bg-[#0E0F11]/12 rounded-full overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-[#B8935A] transition-[width] duration-150 ease-out"
                      style={{ width: `${scrollState.progress * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex sm:hidden items-center gap-2 shrink-0">
                  <GalleryArrowButton
                    direction="prev"
                    disabled={!scrollState.canScrollLeft}
                    onClick={() => scrollGalleryByPage(-1)}
                    className="inline-flex"
                  />
                  <GalleryArrowButton
                    direction="next"
                    disabled={!scrollState.canScrollRight}
                    onClick={() => scrollGalleryByPage(1)}
                    className="inline-flex"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Swipeable Multi-Image Lightbox Modal */}
      <ProjectLightbox
        key={selectedProject?.id || 'closed'}
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrevProject={handlePrevProject}
        onNextProject={handleNextProject}
      />
    </section>
  );
}
