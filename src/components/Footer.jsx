import { NAV_LINKS, SITE_META, SOCIAL_LINKS } from '../data/siteContent';
import BrandMark from './BrandMark';

function SocialIcon({ name }) {
  if (name === 'linkedin') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === 'instagram') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === 'facebook') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

/**
 * Slim Editorial Footer: one compact top bar (BrandMark, centered nav links, social icons)
 * over a hairline copyright row.
 */
export default function Footer() {
  return (
    <footer className="section-dark border-t border-[var(--border-dark)] py-3 sm:py-4">
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6 pb-4 sm:pb-5 border-b border-[var(--border-dark)]">
          {/* Left: Compact BrandMark */}
          <div className="shrink-0">
            <BrandMark variant="footer" />
          </div>

          {/* Center: Compact Navigation Links */}
          <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center min-h-[44px] py-2 text-sm text-[#B3AEA4] hover:text-[#F5F2EC] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: 4 Social Icon Buttons (>= 44x44 touch targets) */}
          <div className="flex items-center gap-2 shrink-0">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${SITE_META.companyName} on ${item.label}`}
                className="inline-flex items-center justify-center w-11 h-11 border border-[var(--border-dark)] hover:border-[#B8935A] text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors"
              >
                <SocialIcon name={item.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#B3AEA4]">
          <p>{SITE_META.copyright}</p>
          <p className="tracking-wider uppercase text-[#B3AEA4]">
            38+ Years · 100+ Projects · 13 Countries
          </p>
        </div>
      </div>
    </footer>
  );
}
