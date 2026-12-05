/**
 * Official MODELS INDIA logo component (sourced from /public/logo1.png.tif).
 * - `variant="navbar"`: displays `/logo1.png` (44–46px) on sm+ screens, and
 *   the cropped red circular MI icon (`/logo1-icon.png`) + `MODELS INDIA`
 *   wordmark on compact mobile (< 640px) so the tagline never becomes unreadable.
 * - `variant="footer"` / `"drawer"`: displays the full horizontal `/logo1.png`.
 */
export default function BrandMark({ variant = 'navbar' }) {
  const sizeClass =
    variant === 'footer'
      ? 'h-9 sm:h-10 w-auto' // 36px–40px in compact footer
      : 'h-10 sm:h-11 w-auto'; // 40px–44px in drawer

  if (variant === 'navbar') {
    return (
      <a
        href="#top"
        className="inline-flex items-center min-h-[44px] shrink-0 focus-visible:outline-none"
        aria-label="MODELS INDIA — Back to top"
      >
        {/* Mobile (< 640px): Circular MI emblem + MODELS INDIA wordmark */}
        <span className="flex sm:hidden items-center gap-2.5 h-[34px]">
          <img
            src="/logo1-icon.png"
            alt=""
            aria-hidden="true"
            width={34}
            height={34}
            className="h-[34px] w-[34px] object-contain shrink-0"
          />
          <span className="font-sans font-bold text-[17px] tracking-[0.06em] uppercase text-[#F5F2EC] whitespace-nowrap leading-none">
            MODELS INDIA
          </span>
        </span>

        {/* Tablet & Desktop (>= 640px): Full transparent logo1 lockup */}
        <img
          src="/logo1.png"
          alt="MODELS INDIA — We Make Models Close to Reality"
          width={1611}
          height={320}
          className="hidden sm:block h-[42px] md:h-[46px] w-auto object-contain"
        />
      </a>
    );
  }

  return (
    <a
      href="#top"
      className="inline-flex items-center min-h-[44px] shrink-0 focus-visible:outline-none"
      aria-label="MODELS INDIA — Back to top"
    >
      <img
        src="/logo1.png"
        alt="MODELS INDIA — We Make Models Close to Reality"
        width={1611}
        height={320}
        className={`${sizeClass} object-contain`}
      />
    </a>
  );
}
