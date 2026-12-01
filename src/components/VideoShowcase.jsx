import { useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import { YOUTUBE_CONFIG } from '../data/siteContent';
import Reveal from './Reveal';

/**
 * Extracts a clean 11-character YouTube video ID whether the user provides
 * an ID directly (`ymiIcr43Yxc`) or a full share/watch URL.
 */
function parseYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : trimmed;
}

function getThumbnailUrl(videoId, quality = 'hqdefault') {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * Lite/Facade YouTube Video Section ("See Our Work in Motion").
 * Renders a lightweight thumbnail + brass play button and only mounts
 * the iframe once clicked.
 */
export default function VideoShowcase() {
  const initialVideo = {
    id: parseYouTubeId(YOUTUBE_CONFIG.featuredVideo.id),
    title: YOUTUBE_CONFIG.featuredVideo.title,
    caption: YOUTUBE_CONFIG.featuredVideo.caption,
  };

  const [activeVideo, setActiveVideo] = useState(initialVideo);
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbQuality, setThumbQuality] = useState('maxresdefault');

  const additionalVideos = YOUTUBE_CONFIG.additionalVideos || [];

  const handleSelectAdditional = (item) => {
    const id = parseYouTubeId(item.id);
    setThumbQuality('maxresdefault');
    setActiveVideo({
      id,
      title: item.title,
      caption: item.duration ? `Studio Clip · ${item.duration}` : 'Studio Film',
    });
    setIsPlaying(true);
  };

  return (
    <section
      id="motion"
      aria-labelledby="video-section-heading"
      className="section-dark section-pad border-t border-[var(--border-dark)]"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B8935A] font-medium">
                {YOUTUBE_CONFIG.eyebrow}
              </p>
            </div>
            <h2 id="video-section-heading" className="type-h2 text-[#F5F2EC] mb-4">
              {YOUTUBE_CONFIG.heading}
            </h2>
            <p className="type-lead text-[#B3AEA4]">{YOUTUBE_CONFIG.supportingText}</p>
          </Reveal>

          <Reveal delay={80}>
            <a
              href={YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 border border-[var(--border-dark)] hover:border-[#B8935A] text-sm text-[#F5F2EC] hover:text-[#B8935A] rounded-[2px] transition-colors shrink-0"
            >
              <span>{YOUTUBE_CONFIG.channelLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Main 16:9 Lite YouTube Facade */}
        <Reveal>
          <div className="relative w-full aspect-video bg-[#16181C] border border-[var(--border-dark)] rounded-[2px] overflow-hidden shadow-2xl">
            {isPlaying ? (
              <iframe
                key={activeVideo.id}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play video: ${activeVideo.title}`}
                className="group relative w-full h-full block text-left focus-visible:outline-none cursor-pointer"
              >
                <img
                  src={getThumbnailUrl(activeVideo.id, thumbQuality)}
                  alt={activeVideo.title}
                  loading="lazy"
                  decoding="async"
                  onError={() => {
                    if (thumbQuality !== 'hqdefault') setThumbQuality('hqdefault');
                  }}
                  className="img-zoom w-full h-full object-cover opacity-85"
                />

                {/* Editorial Vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0F11]/90 via-[#0E0F11]/25 to-[#0E0F11]/35"
                />

                {/* Custom Brass Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#B8935A] group-hover:bg-[#C9A46C] text-[#0E0F11] shadow-xl transition-transform duration-300 group-hover:scale-105">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8935A] mb-1">
                      {activeVideo.caption}
                    </p>
                    <p className="font-display text-lg sm:text-2xl text-[#F5F2EC]">
                      {activeVideo.title}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#F5F2EC]/85 bg-[#0E0F11]/75 px-3 py-1.5 border border-[var(--border-dark)] rounded-[2px]">
                    Click to Play
                  </span>
                </div>
              </button>
            )}
          </div>
        </Reveal>

        {/* Optional Row of Additional Video Thumbnails */}
        {additionalVideos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {additionalVideos.map((vid, idx) => {
              const vidId = parseYouTubeId(vid.id);
              const isCurrent = isPlaying && activeVideo.title === vid.title;
              return (
                <button
                  key={`${vid.title}-${idx}`}
                  type="button"
                  onClick={() => handleSelectAdditional(vid)}
                  className={`group flex items-center gap-4 p-3 text-left bg-[#16181C] border rounded-[2px] transition-colors min-h-[76px] cursor-pointer ${
                    isCurrent
                      ? 'border-[#B8935A]'
                      : 'border-[var(--border-dark)] hover:border-[#B8935A]/60'
                  }`}
                >
                  <div className="relative w-28 aspect-video shrink-0 overflow-hidden bg-[#0E0F11] rounded-[2px]">
                    <img
                      src={getThumbnailUrl(vidId, 'hqdefault')}
                      alt={vid.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#0E0F11]/35">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#B8935A] text-[#0E0F11]">
                        <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#F5F2EC] group-hover:text-[#B8935A] transition-colors line-clamp-2">
                      {vid.title}
                    </p>
                    {vid.duration && (
                      <p className="text-xs text-[#B3AEA4] mt-1 tabular-nums">{vid.duration}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
