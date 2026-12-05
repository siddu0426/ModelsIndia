import {
  ABOUT_CONTENT,
  SITE_META,
} from '../data/siteContent';
import Reveal from './Reveal';
import CapabilitiesShowcase from './CapabilitiesShowcase';

/**
 * About / Why Us: 38-year studio story, differentiators, and full-bleed Build Journey.
 */
export default function About() {
  return (
    <section id="about" className="section-light section-pad border-b border-[var(--border-light)]">
      <div className="container-editorial pb-16">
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
      </div>

      {/* Full-bleed Dark Build Journey Showcase */}
      <CapabilitiesShowcase />
    </section>
  );
}
