import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

/**
 * Accessible Lightbox Modal for Portfolio Projects.
 * Supports Escape to close and Left/Right arrow keys to cycle items.
 */
export default function ProjectLightbox({ project, onClose, onPrev, onNext }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#0E0F11]/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#16181C] text-[#F5F2EC] border border-[var(--border-dark)] rounded-[2px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-[#16181C]/95 backdrop-blur border-b border-[var(--border-dark)]">
          <span className="text-xs uppercase tracking-[0.2em] text-[#B8935A]">
            {project.category} · {project.year}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-11 h-11 bg-[#0E0F11] border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] rounded-[2px] transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-[#0E0F11] relative aspect-[16/11] lg:aspect-auto lg:min-h-[440px]">
            <img
              src={project.image}
              alt={project.alt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B3AEA4] mb-2">
                {project.location}
              </p>
              <h3 id="lightbox-project-title" className="type-h3 text-[#F5F2EC] mb-4">
                {project.title}
              </h3>
              <p className="type-body text-[#B3AEA4] text-sm sm:text-base mb-6">
                {project.summary}
              </p>

              {/* Technical Specifications Table */}
              <dl className="grid grid-cols-2 gap-4 py-4 border-y border-[var(--border-dark)] text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                    Scale
                  </dt>
                  <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.scale}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                    Footprint
                  </dt>
                  <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.dimensions}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4]">
                    Commissioned By
                  </dt>
                  <dd className="text-[#F5F2EC] font-medium mt-0.5">{project.client}</dd>
                </div>
              </dl>

              {/* Deliverables Chips */}
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B3AEA4] mb-2.5">
                  Scope Delivered
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 bg-[#0E0F11] border border-[var(--border-dark)] text-[#F5F2EC]/90 rounded-[2px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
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
