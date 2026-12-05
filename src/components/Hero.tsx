import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IMAGES } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';

const HERO_SLIDE_IMAGES = [
  IMAGES.heroNailgun,
  IMAGES.heroQualityCloseup,
  IMAGES.heroPrivateHouse,
  IMAGES.hero,
] as const;

export function Hero() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = HERO_SLIDE_IMAGES.map((src, idx) => ({
    src,
    ...t.hero.slides[idx],
  }));

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDE_IMAGES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDE_IMAGES.length) % HERO_SLIDE_IMAGES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDE_IMAGES.length);
  };

  const currentSlide = slides[activeIndex];

  return (
    <section id="top" className="border-b border-[#E2E2DE] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#5C6068] mb-4">
                {t.hero.kicker}
              </p>
              <h1 className="text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#181A1F] [text-wrap:balance]">
                {t.hero.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4A4E56] max-w-[54ch]">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E]"
              >
                <span>{t.hero.ctaCatalog}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#181A1F] bg-[#F7F7F5] hover:bg-[#ECECE9] border border-[#D4D4CF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E]"
              >
                {t.hero.ctaCalculator}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              data-testid="hero-carousel"
              data-active-slide={activeIndex}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-[#E2E2DE] bg-[#181A1F]"
            >
              {slides.map((slide, idx) => (
                <div
                  key={slide.src}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <ResilientImage
                    src={slide.src}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 pt-14 flex items-end justify-between gap-4">
                <div className="text-white max-w-[40ch]">
                  <div className="text-sm font-bold leading-snug">
                    {currentSlide.title}
                  </div>
                  <p className="mt-1 text-xs text-white/85 leading-relaxed">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.hero.prevSlideAria}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.hero.nextSlideAria}
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                className="absolute top-3 right-3 z-20 flex items-center gap-1.5"
                role="tablist"
                aria-label={t.hero.slidesTablistAria}
              >
                {slides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={t.hero.slideAria(idx, slide.title)}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#D9531E]'
                        : 'w-2.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#E2E2DE] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.benchmarks.map((item) => (
            <div key={item.label}>
              <div className="text-xs font-medium text-[#5C6068]">{item.label}</div>
              <div className="mt-1 text-xl font-bold text-[#181A1F] tabular-nums">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-[#5C6068]">{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
