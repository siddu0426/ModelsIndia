import { CLIENT_LOGOS, TRUST_STATS } from '../data/siteContent';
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
 * Trust Strip: Key studio metrics with animated counters + grayscale client logos.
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 pb-12 border-b border-[var(--border-light)]"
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

        {/* Client Logos Row (Grayscale Placeholders) */}
        <div className="pt-10">
          <div className="flex items-center gap-3 mb-7">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] text-[#4B4842] font-medium">
              Selected Partners &amp; Institutions
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 items-stretch">
            {CLIENT_LOGOS.map((client) => (
              <li
                key={client.id}
                className="h-full flex flex-col items-start sm:items-center justify-center p-4 border border-[var(--border-light)]/70 rounded-[2px] bg-white/40 grayscale opacity-75 hover:opacity-100 transition-opacity duration-300"
              >
                {/* Placeholder architectural wordmark — swap with real client SVG/IMG */}
                <div className="flex items-center gap-2 text-[#0E0F11]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect x="3" y="3" width="8" height="18" stroke="currentColor" strokeWidth="1.6" />
                    <rect x="13" y="9" width="8" height="12" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <span className="font-display text-sm sm:text-base tracking-tight font-medium">
                    {client.name}
                  </span>
                </div>
                <span className="text-[11px] uppercase tracking-[0.15em] text-[#5E5A52] mt-1">
                  {client.subtitle}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
