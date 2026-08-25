"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { heroSlides } from "@/data/heroSlides";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function HeroCarousel() {
  const [carousel, setCarousel] = useState<SwiperInstance | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!carousel) return;

    const syncPlayback = () => {
      const shouldStop = paused || reducedMotion || document.hidden;
      if (shouldStop) {
        carousel.autoplay.stop();
      } else {
        carousel.autoplay.start();
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => document.removeEventListener("visibilitychange", syncPlayback);
  }, [carousel, paused, reducedMotion]);

  return (
    <div
      className="hero-carousel-shell"
      aria-roledescription="carousel"
      aria-label="Navjyoti solution highlights"
      onMouseEnter={() => carousel?.autoplay.pause()}
      onMouseLeave={() => {
        if (!paused && !reducedMotion) carousel?.autoplay.resume();
      }}
    >
      <div className="hero-carousel-glow" aria-hidden="true" />
      <Swiper
        className="hero-carousel"
        modules={[A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={800}
        loop
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{ enabled: true }}
        navigation={{
          prevEl: ".hero-carousel-prev",
          nextEl: ".hero-carousel-next",
        }}
        pagination={{
          el: ".hero-carousel-pagination",
          clickable: true,
          bulletClass: "hero-carousel-bullet",
          bulletActiveClass: "hero-carousel-bullet-active",
          renderBullet: (index, className) =>
            `<button class="${className}" type="button" aria-label="Go to solution ${index + 1}"></button>`,
        }}
        onSwiper={setCarousel}
        onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <article
              className="hero-carousel-slide"
              aria-hidden={activeSlide !== index}
            >
              <PremiumCardImage
                src={slide.image}
                alt={slide.alt}
                priority={index === 0}
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 48vw, (min-width: 768px) 720px, 100vw"
              />
              <div className="hero-carousel-copy">
                <div className="flex items-center justify-between gap-4">
                  <p className="hero-carousel-category">{slide.category}</p>
                  <span className="hero-carousel-count" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
                  </span>
                </div>
                <h2>{slide.title}</h2>
                <p className="hero-carousel-description">{slide.description}</p>
                <ul className="hero-carousel-features" aria-label={`${slide.category} features`}>
                  {slide.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-carousel-controls">
        <button className="hero-carousel-control hero-carousel-prev" type="button" aria-label="Previous solution">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="hero-carousel-pagination" aria-label="Choose a solution slide" />
        <button
          className="hero-carousel-control"
          type="button"
          aria-label={paused ? "Play carousel" : "Pause carousel"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
        <button className="hero-carousel-control hero-carousel-next" type="button" aria-label="Next solution">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {activeSlide + 1} of {heroSlides.length}: {heroSlides[activeSlide].title}
      </p>
    </div>
  );
}
