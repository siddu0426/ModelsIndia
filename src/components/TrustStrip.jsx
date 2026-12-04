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

const BADGE_CLASS =
  'flex items-center justify-center text-center px-3.5 py-2.5 border border-[var(--border-light)]/80 rounded-[2px] bg-white/45 hover:border-[#0E0F11]/35 hover:bg-white/80 transition-colors duration-200 whitespace-nowrap shrink-0';

function MarqueeRow({ names, direction }) {
  const trackDirClass = direction === 'right' ? 'marquee-right' : 'marquee-left';

  return (
    <div className="marquee-row">
      <div className={`marquee-track ${trackDirClass}`}>
        <ul className="marquee-list flex items-center gap-3.5 pr-3.5 shrink-0">
          {names.map((name, idx) => (
            <li key={`a-${idx}`} className={BADGE_CLASS}>
              <span className="text-xs sm:text-[13px] font-medium tracking-tight text-[#0E0F11]/85 leading-snug">
                {name}
              </span>
            </li>
          ))}
        </ul>
        <ul
          aria-hidden="true"
          className="marquee-list marquee-duplicate flex items-center gap-3.5 pr-3.5 shrink-0"
        >
          {names.map((name, idx) => (
            <li key={`b-${idx}`} className={BADGE_CLASS}>
              <span className="text-xs sm:text-[13px] font-medium tracking-tight text-[#0E0F11]/85 leading-snug">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Trust Strip: Key studio metrics with animated counters + seamless dual-row marquee client roster.
 */
export default function TrustStrip() {
  const [statsRef, statsInView] = useInView({ threshold: 0.2 });

  const midpoint = Math.ceil(CLIENT_NAMES.length / 2);
  const row1Names = CLIENT_NAMES.slice(0, midpoint);
  const row2Names = CLIENT_NAMES.slice(midpoint);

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

        {/* Client Roster Header */}
        <div className="pt-10 pb-7">
          <div className="flex items-center gap-3">
            <span className="inline-block w-6 h-[1px] bg-[#B8935A]" aria-hidden="true" />
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#4B4842] font-medium">
              {CLIENTS_HEADER}
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Dual-Row Marquee Region */}
      <div role="region" aria-label="Our clients">
        <ul className="sr-only">
          {CLIENT_NAMES.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <div aria-hidden="true" className="flex flex-col gap-3.5">
          <MarqueeRow names={row1Names} direction="left" />
          <MarqueeRow names={row2Names} direction="right" />
        </div>
      </div>
    </section>
  );
}
