import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/siteContent';
import { useParallax } from '../hooks/useParallax';

/**
 * Full-viewport Hero section with gentle background parallax and editorial framing.
 */
export default function Hero() {
  const parallaxY = useParallax(0.2, 110);

  return (
    <section
      id="top"
      className="section-dark relative min-h-[100svh] flex items-end pb-14 pt-28 sm:pb-20 sm:pt-32 overflow-hidden"
    >
      {/* Parallax Background Photograph */}
      <div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.08)` }}
      >
        <img
          src={HERO_CONTENT.image.src}
          alt={HERO_CONTENT.image.alt}
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </div>

      {/* Soft Architectural Vignette Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0E0F11] via-[#0E0F11]/65 to-[#0E0F11]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0E0F11]/90 via-[#0E0F11]/40 to-transparent"
      />

      {/* Editorial Content */}
      <div className="container-editorial relative z-10 w-full">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
              {HERO_CONTENT.eyebrow}
            </p>
          </div>

          <h1 className="font-display text-[#F5F2EC] text-[clamp(2.15rem,4.1vw+0.8rem,4.35rem)] leading-[1.08] tracking-[-0.024em] text-balance mb-6 max-w-4xl">
            {HERO_CONTENT.headline}
          </h1>

          <p className="type-lead text-[#B3AEA4] max-w-2xl mb-10">
            {HERO_CONTENT.subtext}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] font-medium text-sm sm:text-base tracking-wide rounded-[2px] transition-colors duration-200"
            >
              {HERO_CONTENT.primaryCta.label}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 border border-[#F5F2EC]/30 hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] text-sm sm:text-base tracking-wide rounded-[2px] transition-colors duration-200"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Subtle Bottom Hairline Bar */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4 text-xs tracking-widest uppercase text-[#B3AEA4]">
          <span>CAD · BIM · Physical Craft</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#B8935A] transition-colors"
            aria-label="Scroll to about MODELS INDIA"
          >
            <span>Explore Studio</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#B8935A]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
