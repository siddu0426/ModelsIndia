import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';
import Reveal from './Reveal';

/**
 * Editorial Testimonial Carousel with accessible controls (>= 44px hit targets).
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const handlePrev = () => setIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      aria-label="Client Testimonials"
      aria-roledescription="carousel"
      className="section-dark section-pad"
    >
      <div className="container-editorial">
        <Reveal className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
                Client Perspectives
              </p>
            </div>
            <span className="text-xs tracking-[0.2em] text-[#B3AEA4] tabular-nums">
              0{index + 1} / 0{total}
            </span>
          </div>

          {/* Quote Block */}
          <div className="relative bg-[#16181C] border border-[var(--border-dark)] rounded-[2px] p-7 sm:p-12">
            <Quote
              className="w-8 h-8 text-[#B8935A]/60 mb-6"
              aria-hidden="true"
            />

            <blockquote className="min-h-[140px] sm:min-h-[130px]">
              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.42] text-[#F5F2EC] tracking-tight">
                &ldquo;{active.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[var(--border-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-base font-medium text-[#F5F2EC]">{active.author}</p>
                <p className="text-sm text-[#B3AEA4]">{active.role}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B8935A] mt-1">
                  {active.project}
                </p>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Dot Indicators (44px touch targets around visible pill) */}
          <div className="flex items-center justify-center gap-1 mt-4">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={`${item.author}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial from ${item.author}`}
                aria-current={i === index ? 'true' : undefined}
                className="inline-flex items-center justify-center w-11 h-11 group"
              >
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    i === index
                      ? 'w-7 bg-[#B8935A]'
                      : 'w-3 bg-[#F5F2EC]/30 group-hover:bg-[#F5F2EC]/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
