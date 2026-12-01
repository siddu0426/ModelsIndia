import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import FeaturedWork from './components/FeaturedWork';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * ModelsIndia — Single-page Editorial Marketing Website
 * Section cadence alternates cleanly between deep charcoal (#0E0F11)
 * and warm off-white (#F5F2EC) with muted brass (#B8935A) accents.
 */
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Accessible Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:bg-[#B8935A] focus:text-[#0E0F11] focus:font-medium focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      {/* 1. Sticky Minimal Navbar */}
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 2. Hero (Dark) */}
        <Hero />

        {/* 3. Trust Strip: Animated Counters & Client Logos (Light) */}
        <TrustStrip />

        {/* 4. Services (Dark) */}
        <Services />

        {/* 5. Featured Work & Lightbox (Light) */}
        <FeaturedWork />

        {/* 6. 5-Step Process Timeline (Dark) */}
        <Process />

        {/* 7. Why Us / About Studio (Light) */}
        <About />

        {/* 8. Client Testimonials Carousel (Dark) */}
        <Testimonials />

        {/* 9. Project Enquiry & Studio Contact (Light) */}
        <Contact />
      </main>

      {/* 10. Footer (Dark) */}
      <Footer />
    </div>
  );
}
