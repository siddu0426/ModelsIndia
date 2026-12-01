import { useMemo, useState } from 'react';
import { Expand, Images } from 'lucide-react';
import { PROJECTS } from '../data/siteContent';
import Reveal from './Reveal';
import ProjectImage from './ProjectImage';
import ProjectLightbox from './ProjectLightbox';

/**
 * Featured Work: Filterable real project gallery with swipeable multi-photo lightbox.
 */
export default function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = filteredProjects.findIndex((p) => p.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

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
        {/* Header + Filter Bar */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12 sm:mb-14">
          <Reveal className="max-w-xl">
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

          {/* Category Filter Buttons (>= 44px touch targets) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 shrink-0"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedId(null);
                  }}
                  className={`min-h-[44px] px-4 sm:px-5 text-xs sm:text-sm tracking-wide rounded-[2px] border transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#0E0F11] text-[#F5F2EC] border-[#0E0F11] font-medium'
                      : 'bg-transparent text-[#0E0F11] border-[var(--border-light)] hover:border-[#0E0F11]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid (3 -> 2 -> 1 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredProjects.map((project, idx) => {
            const photoCount = project.images?.length || (project.coverImage ? 1 : 0);
            return (
              <Reveal key={project.id} delay={(idx % 3) * 60}>
                <article className="group card-lift h-full flex flex-col bg-white border border-[var(--border-light)] hover:border-[#0E0F11]/40 rounded-[2px] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="text-left flex-1 flex flex-col focus-visible:outline-none cursor-pointer"
                    aria-label={`Inspect ${project.title} scale model gallery and specifications`}
                  >
                    <div className="relative w-full aspect-[16/11] overflow-hidden bg-[#EBE6DC]">
                      <ProjectImage
                        src={project.coverImage}
                        alt={`${project.title} — ${project.category} scale model (${project.location})`}
                        title={project.title}
                        category={project.category}
                        imgClassName={`img-zoom ${project.imagePosition || ''}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0E0F11]/55 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity pointer-events-none"
                      />
                      <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#0E0F11]/85 text-[#F5F2EC] text-[11px] uppercase tracking-[0.16em] rounded-[2px]">
                        {project.category}
                      </div>

                      {photoCount > 1 && (
                        <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0E0F11]/85 text-[#F5F2EC] text-[11px] tracking-[0.1em] rounded-[2px]">
                          <Images className="w-3.5 h-3.5 text-[#B8935A]" aria-hidden="true" />
                          <span>{photoCount}</span>
                        </div>
                      )}

                      <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0E0F11]/85 text-[#F5F2EC] text-[11px] uppercase tracking-[0.14em] rounded-[2px] opacity-90 group-hover:bg-[#B8935A] group-hover:text-[#0E0F11] transition-colors">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect</span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#5E5A52] mb-2">
                          <span className="truncate">{project.location}</span>
                          {project.scale && (
                            <span className="font-medium text-[#0E0F11] shrink-0">
                              Scale {project.scale}
                            </span>
                          )}
                        </div>
                        <h3 className="type-h3 text-[#0E0F11] group-hover:text-[#7A5B2B] transition-colors mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#4B4842] line-clamp-2 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[var(--border-light)] flex items-center justify-between text-xs text-[#4B4842]">
                        <span className="truncate pr-2">{project.client}</span>
                        <span className="shrink-0">{project.year}</span>
                      </div>
                    </div>
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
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
