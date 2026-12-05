import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/siteContent';
import BrandMark from './BrandMark';

/**
 * Sticky minimal navigation bar.
 * Always solid dark (#0E0F11) behind the logo so no bright/busy background
 * ever creates a visible edge around the dark-background logo.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-[#0E0F11] border-b transition-colors duration-300 ${
          scrolled ? 'border-[var(--border-dark)] shadow-lg shadow-black/25' : 'border-[#0E0F11]'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="container-editorial flex items-center justify-between py-4 sm:py-5"
        >
          {/* Left-aligned Logo with generous clear space (>= height of red square) */}
          <div className="pr-4 sm:pr-8">
            <BrandMark variant="navbar" />
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] px-1 text-sm tracking-wide text-[#F5F2EC]/85 hover:text-[#B8935A] transition-colors duration-200 whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] text-sm font-medium tracking-wide rounded-[2px] transition-colors duration-200 whitespace-nowrap"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle (>= 44px touch target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F2EC] border border-[var(--border-dark)] rounded-[2px] hover:border-[#B8935A] transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Full-screen Mobile Navigation Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#0E0F11] text-[#F5F2EC] flex flex-col justify-between p-6 sm:p-10 lg:hidden"
        >
          <div className="flex items-center justify-between py-2">
            <BrandMark variant="drawer" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 text-[#F5F2EC] border border-[var(--border-dark)] rounded-[2px] hover:border-[#B8935A] shrink-0"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="flex flex-col gap-1 my-auto py-4">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href} className="border-b border-[var(--border-dark)]">
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between min-h-[52px] py-2.5 font-display text-2xl sm:text-3xl text-[#F5F2EC] hover:text-[#B8935A] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-widest text-[#B8935A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="space-y-4 border-t border-[var(--border-dark)] pt-6">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="flex items-center justify-center gap-2 w-full min-h-[48px] bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] font-medium text-base tracking-wide rounded-[2px] transition-colors"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#B3AEA4] text-center tracking-wide">
              MODELS INDIA · Architectural Scale-Model Studio
            </p>
          </div>
        </div>
      )}
    </>
  );
}
