import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import FeaturedWork from './components/FeaturedWork';
import VideoShowcase from './components/VideoShowcase';
// import Process from './components/Process';
// import Testimonials from './components/Testimonials';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * MODELS INDIA — Single-page Editorial Marketing Website
 */
export default function App() {
  const [careerSelection, setCareerSelection] = useState({ role: '', seq: 0 });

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

        {/* 3. About / Differentiators / Capabilities (Light) */}
        <About />

        {/* 4. Trust Strip: 38+ Years / 100+ Projects / 13 Countries + Marquee Clients (Light) */}
        <TrustStrip />

        {/* 5. Services (Dark) */}
        <Services />

        {/* 6. Real Project Gallery & Swipeable Lightbox (Light) */}
        <FeaturedWork />

        {/* 7. See Our Work in Motion — Lite YouTube Facade (Dark) */}
        <VideoShowcase />

        {/* 8. 5-Step Process Timeline (Light) — commented out for now
        <Process />
        */}

        {/* 9. Client Testimonials Carousel (Dark) — commented out for now
        <Testimonials />
        */}

        {/* 10. Studio Careers & Open Roles (Elevated Light) */}
        <Careers
          onSelectCareer={(role) =>
            setCareerSelection((prev) => ({ role, seq: prev.seq + 1 }))
          }
        />

        {/* 11. Project Enquiry & Studio Contact (Light) */}
        <Contact key={careerSelection.seq} prefilledType={careerSelection.role} />
      </main>

      {/* 11. Footer (Dark) */}
      <Footer />
    </div>
  );
}
