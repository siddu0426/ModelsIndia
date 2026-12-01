import { CLIENT_NAMES, CLIENTS_HEADER, TRUST_STATS } from '../data/siteContent';
import { useCountUp, useInView } from '../hooks/useInView';

function StatItem({ value, suffix, label, active }) {
  const count = useCountUp(value, active);

  return (
    <div className="flex flex-col gap-1.5 py-4 sm:py-2 border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-[var(--border-light)] sm:pr-6">
      <div className="font-display text-4xl sm:text-5xl text-[#0E0F11] tracking-tight tabular-nums">
        {count}
        <span className="text-[#8F6E38]">{suffix}</span>
      </div>
      <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#4B4842] font-medium">
        {label}
      </p>
    </div>
  );
}

/**
 * Trust Strip: Key studio metrics with animated counters + marquee client roster.
 */
export default function TrustStrip() {
  const [statsRef, statsInView] = useInView({ threshold: 0.2 });

  return (
    <section
      id="trust"
      aria-label="Credentials and Clients"
      className="section-light border-b border-[var(--border-light)] py-14 sm:py-20"
    >
      <div className="container-editorial">
        {/* Animated Metrics Row */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pb-12 border-b border-[var(--border-light)]"
        >
          {TRUST_STATS.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              active={statsInView}
            />
          ))}
        </div>

        {/* Marquee Client Names */}
        <div className="pt-10">
          <div className="flex items-center gap-3 mb-7">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#4B4842] font-medium">
              {CLIENTS_HEADER}
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3 items-stretch">
            {CLIENT_NAMES.map((name) => (
              <li
                key={name}
                className="h-full flex items-center justify-center text-center px-3 py-2.5 border border-[var(--border-light)]/80 rounded-[2px] bg-white/45 hover:border-[#0E0F11]/35 hover:bg-white/80 transition-colors duration-200"
              >
                <span className="text-xs sm:text-[13px] font-medium tracking-tight text-[#0E0F11]/85 leading-snug">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
