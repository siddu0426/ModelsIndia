import { useEffect, useMemo, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/siteContent';
import ProjectImage from './ProjectImage';

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));

/**
 * Accessible Lightbox Modal with swipeable multi-image gallery,
 * keyboard navigation (ArrowLeft/Right for photos, Escape to close),
 * and project prev/next controls.
 */
export default function ProjectLightbox({
  project,
  onClose,
  onPrevProject,
  onNextProject,
}) {
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);
  const [imageIndex, setImageIndex] = useState(0);

  const galleryImages = useMemo(() => {
    if (!project) return [];
    const list = project.images?.length
      ? project.images
      : project.coverImage
        ? [project.coverImage]
        : [];
    return Array.from(new Set(list.filter(Boolean)));
  }, [project]);

  const totalImages = galleryImages.length;
  const safeIdx = totalImages > 0 ? Math.min(imageIndex, totalImages - 1) : 0;
  const currentSrc = totalImages > 0 ? galleryImages[safeIdx] : '';

  const handlePrevImage = () => {
    if (totalImages > 1) {
      setImageIndex((i) => (i - 1 + totalImages) % totalImages);
    } else {
      onPrevProject();
    }
  };

  const handleNextImage = () => {
    if (totalImages > 1) {
      setImageIndex((i) => (i + 1) % totalImages);
    } else {
      onNextProject();
    }
  };

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        if (totalImages > 1) {
          setImageIndex((i) => (i - 1 + totalImages) % totalImages);
        } else {
          onPrevProject();
        }
      }
      if (e.key === 'ArrowRight') {
        if (totalImages > 1) {
          setImageIndex((i) => (i + 1) % totalImages);
        } else {
          onNextProject();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, totalImages, onClose, onPrevProject, onNextProject]);

  if (!project) return null;

  const catMeta = CATEGORY_MAP[project.category];
  const categoryLabel = catMeta?.label || project.category;
  const categoryFullName = catMeta?.fullName || project.category;
  const headerMeta = [categoryLabel, project.location].filter(Boolean).join(' · ');
  const subMeta = [project.location, project.year].filter(Boolean).join(' · ');

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || totalImages <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handleNextImage();
      else handlePrevImage();
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-[#0E0F11]/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#16181C] text-[#F5F2EC] border border-[var(--border-dark)] rounded-[2px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#16181C]/95 backdrop-blur border-b border-[var(--border-dark)]">
          <span className="text-xs uppercase tracking-[0.18em] text-[#B8935A] truncate">
            {headerMeta}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrevProject}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onNextProject}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-11 h-11 bg-[#0E0F11] border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors ml-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Swipeable Gallery Stage */}
          <div className="lg:col-span-7 bg-[#0E0F11] flex flex-col">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[16/11] lg:aspect-[16/12] w-full overflow-hidden select-none"
            >
              <ProjectImage
                key={currentSrc || project.id}
                src={currentSrc}
                alt={`${project.title} — photo ${safeIdx + 1} of ${Math.max(totalImages, 1)}`}
                title={project.title}
                category={categoryLabel}
                sizes="(max-width: 1023px) 100vw, 60vw"
                eager
                darkFallback
                showPendingLabel
              />

              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-[2px] bg-[#0E0F11]/80 hover:bg-[#B8935A] text-[#F5F2EC] hover:text-[#0E0F11] border border-[var(--border-dark)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-[2px] bg-[#0E0F11]/80 hover:bg-[#B8935A] text-[#F5F2EC] hover:text-[#0E0F11] border border-[var(--border-dark)] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#0E0F11]/85 text-[#F5F2EC] text-xs tracking-widest tabular-nums rounded-[2px] border border-[var(--border-dark)]">
                    0{safeIdx + 1} / 0{totalImages}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {totalImages > 1 && (
              <div className="flex items-center gap-2 p-3 bg-[#121418] border-t border-[var(--border-dark)] overflow-x-auto">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    aria-label={`View photo ${idx + 1} of ${project.title}`}
                    aria-current={idx === safeIdx ? 'true' : undefined}
                    className={`relative w-20 h-14 shrink-0 overflow-hidden rounded-[2px] border transition-all cursor-pointer ${
                      idx === safeIdx
                        ? 'border-[#B8935A] opacity-100'
                        : 'border-[var(--border-dark)] opacity-55 hover:opacity-90'
                    }`}
                  >
                    <ProjectImage
                      src={imgSrc}
                      alt=""
                      title={project.title}
                      sizes="80px"
                      darkFallback
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              {subMeta && (
                <p className="text-xs uppercase tracking-[0.18em] text-[#B3AEA4] mb-2">
                  {subMeta}
                </p>
              )}
              <h3 id="lightbox-project-title" className="type-h3 text-[#F5F2EC] mb-4">
                {project.title}
              </h3>
              {project.shortDescription && (
                <p className="type-body text-[#B3AEA4] text-sm sm:text-base mb-6">
                  {project.shortDescription}
                </p>
              )}

              {/* Technical Specifications (only non-empty fields rendered) */}
              <dl className="grid grid-cols-2 gap-4 py-4 border-y border-[var(--border-dark)] text-sm">
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                    Category
                  </dt>
                  <dd className="text-[#F5F2EC] font-medium mt-0.5">{categoryFullName}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                      Location
                    </dt>
                    <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.location}</dd>
                  </div>
                )}
                {project.scale && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                      Scale
                    </dt>
                    <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.scale}</dd>
                  </div>
                )}
                {project.client && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                      Client
                    </dt>
                    <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.client}</dd>
                  </div>
                )}
                {project.year && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                      Year
                    </dt>
                    <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.year}</dd>
                  </div>
                )}
              </dl>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] font-medium text-sm tracking-wide rounded-[2px] transition-colors"
            >
              Commission a Similar Model
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
