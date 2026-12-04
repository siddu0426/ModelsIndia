import { FOOTER_CONTENT, NAV_LINKS, SITE_META, SOCIAL_LINKS } from '../data/siteContent';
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
 * Minimal Editorial Footer: BrandMark, quick navigation, social links (IG, LI, YT, FB), copyright.
 */
export default function Footer() {
  return (
    <footer className="section-dark border-t border-[var(--border-dark)] py-14 sm:py-16">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-dark)]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-6">
            <div className="py-2">
              <BrandMark variant="footer" />
            </div>
            <p className="text-sm text-[#B3AEA4] max-w-sm leading-relaxed">
              {FOOTER_CONTENT.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-1 gap-x-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm text-[#B3AEA4] hover:text-[#F5F2EC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-3 md:flex md:flex-col md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B8935A] font-medium mb-4">
                Connect
              </p>
              <div className="flex items-center gap-3">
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
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B3AEA4]">
          <p>{SITE_META.copyright}</p>
          <p className="tracking-wider uppercase text-[#B3AEA4]">
            38+ Years · 100+ Projects · 13 Countries
          </p>
        </div>
      </div>
    </footer>
  );
}
