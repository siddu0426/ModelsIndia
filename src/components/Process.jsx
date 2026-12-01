import { PROCESS_HEADER, PROCESS_STEPS } from '../data/siteContent';
import Reveal from './Reveal';

/**
 * 5-Step Process Timeline: Brief -> Design Study -> Fabrication -> Detailing -> Installation.
 */
export default function Process() {
  return (
    <section id="process" className="section-dark section-pad">
      <div className="container-editorial">
        <Reveal className="max-w-3xl mb-14 sm:mb-18">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
              {PROCESS_HEADER.eyebrow}
            </p>
          </div>
          <h2 className="type-h2 text-[#F5F2EC] mb-5">{PROCESS_HEADER.title}</h2>
          <p className="type-lead text-[#B3AEA4]">{PROCESS_HEADER.description}</p>
        </Reveal>

        {/* Horizontal 5-column Grid on Desktop, Clean Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Connecting Brass Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[var(--border-dark)]"
          />

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} as="li" delay={idx * 70} className="relative flex flex-col">
                {/* Step Node */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5 mb-4">
                  <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-[2px] bg-[#16181C] border border-[#B8935A] text-sm font-medium tracking-[0.18em] text-[#B8935A] shrink-0">
                    {item.step}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#B3AEA4]">
                    {item.duration}
                  </span>
                </div>

                {/* Step Content */}
                <div className="lg:pt-1 pl-16 lg:pl-0 border-l lg:border-l-0 border-[var(--border-dark)] pb-2 lg:pb-0">
                  <h3 className="font-display text-xl sm:text-2xl text-[#F5F2EC] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B3AEA4]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
