import { ArrowUpRight } from 'lucide-react';
import {
  ABOUT_CONTENT,
  CAREERS_CONTENT,
  SITE_META,
  WORKFLOW_CAPABILITIES,
} from '../data/siteContent';
import Reveal from './Reveal';

/**
 * About / Why Us: 38-year studio story, differentiators, 8-stage workflow, and careers.
 */
export default function About({ onSelectCareer }) {
  return (
    <section id="about" className="section-light section-pad border-b border-[var(--border-light)]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Studio Photography */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[#EBE6DC] border border-[var(--border-light)]">
              <img
                src={ABOUT_CONTENT.image.src}
                alt={ABOUT_CONTENT.image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E0F11]/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-[#0E0F11]/90 text-[#F5F2EC] p-4 rounded-[2px] border border-[var(--border-dark)]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B8935A] mb-1">
                  Established {SITE_META.yearEstablished} · {SITE_META.location}
                </p>
                <p className="font-display text-lg">38+ Years · Models &amp; Experience Centers</p>
              </div>
            </div>
          </Reveal>

          {/* Narrative & Differentiators */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#4B4842] font-medium">
                  {ABOUT_CONTENT.eyebrow}
                </p>
              </div>

              <h2 className="type-h2 text-[#0E0F11] mb-6">{ABOUT_CONTENT.title}</h2>
              <p className="type-lead text-[#0E0F11] mb-4">{ABOUT_CONTENT.story}</p>
              <p className="type-body text-[#4B4842] mb-4">{ABOUT_CONTENT.subStory}</p>
              <p className="text-sm sm:text-base font-medium text-[#0E0F11] mb-10">
                {ABOUT_CONTENT.differentiatorLead}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-8 border-t border-[var(--border-light)]">
              {ABOUT_CONTENT.differentiators.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 60}>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-block w-2 h-2 rounded-full bg-[#B8935A] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg sm:text-xl text-[#0E0F11]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4B4842] pl-4.5">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* End-to-End 8-Discipline Engineering Scope */}
        <Reveal className="mt-16 pt-12 border-t border-[var(--border-light)]">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#4B4842] font-medium">
              End-to-End Studio Capabilities
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.title}
                className="p-5 bg-white/60 border border-[var(--border-light)] rounded-[2px]"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#7A5B2B] font-medium">
                  0{idx + 1}
                </span>
                <h4 className="font-display text-lg text-[#0E0F11] mt-1 mb-2">{cap.title}</h4>
                <p className="text-xs sm:text-sm text-[#4B4842] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Careers Strip */}
        {CAREERS_CONTENT.roles.length > 0 && (
          <Reveal className="mt-16 pt-12 border-t border-[var(--border-light)]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
                  <p className="text-xs uppercase tracking-[0.2em] text-[#4B4842] font-medium">
                    {CAREERS_CONTENT.eyebrow}
                  </p>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#0E0F11]">
                  {CAREERS_CONTENT.title}
                </h3>
              </div>
              <p className="text-sm text-[#4B4842] max-w-md">{CAREERS_CONTENT.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CAREERS_CONTENT.roles.map((role) => (
                <a
                  key={role.title}
                  href="#contact"
                  onClick={() => onSelectCareer?.(role.title)}
                  className="group flex items-center justify-between gap-3 min-h-[64px] p-4 bg-[#EBE6DC]/65 hover:bg-[#0E0F11] border border-[var(--border-light)] hover:border-[#0E0F11] rounded-[2px] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0E0F11] group-hover:text-[#F5F2EC] transition-colors truncate">
                      {role.title}
                    </p>
                    <p className="text-xs text-[#4B4842] group-hover:text-[#B3AEA4] transition-colors mt-0.5">
                      {role.qualification}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#7A5B2B] group-hover:text-[#B8935A] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
