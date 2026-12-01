import { ArrowUpRight } from 'lucide-react';
import { SERVICES, SERVICES_HEADER } from '../data/siteContent';
import Reveal from './Reveal';

/**
 * Services Section (6 Capabilities in responsive 3 -> 2 -> 1 grid).
 */
export default function Services() {
  return (
    <section id="services" className="section-dark section-pad">
      <div className="container-editorial">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-14 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
              {SERVICES_HEADER.eyebrow}
            </p>
          </div>
          <h2 className="type-h2 text-[#F5F2EC] mb-5">{SERVICES_HEADER.title}</h2>
          <p className="type-lead text-[#B3AEA4]">{SERVICES_HEADER.description}</p>
        </Reveal>

        {/* 6 Capability Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 3) * 70}>
              <article className="group card-lift h-full flex flex-col bg-[#16181C] border border-[var(--border-dark)] hover:border-[var(--border-accent)] rounded-[2px] overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0E0F11]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="img-zoom w-full h-full object-cover opacity-80 group-hover:opacity-95"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16181C] via-[#16181C]/20 to-transparent"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.2em] text-[#B8935A] bg-[#0E0F11]/85 px-2.5 py-1 border border-[var(--border-dark)]">
                      {service.number}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#F5F2EC]/90 bg-[#0E0F11]/85 px-2.5 py-1 border border-[var(--border-dark)]">
                      {service.scaleTag}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="type-h3 text-[#F5F2EC] mb-3 group-hover:text-[#B8935A] transition-colors">
                      {service.title}
                    </h3>
                    <p className="type-body text-[#B3AEA4] text-sm sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-dark)] flex items-center justify-between">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs uppercase tracking-[0.18em] text-[#B8935A] hover:text-[#F5F2EC] font-medium transition-colors"
                    >
                      <span>Discuss Scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
