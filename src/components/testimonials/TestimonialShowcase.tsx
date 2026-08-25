"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { A11y, Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function TestimonialShowcase() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div
      aria-labelledby="testimonial-showcase-heading"
      className="testimonial-section"
    >
      <div className="testimonial-shell">
        <div
          className="testimonial-carousel"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <Swiper
            className="testimonial-swiper"
            modules={[A11y, Autoplay, Keyboard, Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={18}
            loop
            speed={550}
            keyboard={{ enabled: true, onlyInViewport: true }}
            autoplay={
              reducedMotion
                ? false
                : {
                    delay: 2500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            pagination={{
              el: ".testimonial-pagination",
              clickable: true,
              dynamicBullets: true,
              type: "bullets",
              bulletClass: "testimonial-bullet",
              bulletActiveClass: "testimonial-bullet--active",
              renderBullet: (index: number, className: string) =>
                `<button class="${className}" type="button" aria-label="Go to testimonial ${index + 1}"></button>`,
            }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 20 },
              1200: { slidesPerView: 4, spaceBetween: 28 },
            }}
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            onSlideChange={(s: SwiperType) => setActiveIndex(s.realIndex)}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="testimonial-controls" aria-label="Testimonial controls">
            <button className="testimonial-control testimonial-prev" type="button" aria-label="Previous testimonials">
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="testimonial-pagination" aria-label="Choose a testimonial" />
            <button className="testimonial-control testimonial-next" type="button" aria-label="Next testimonials">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="testimonial-trust-note">
          Testimonials are published with client approval.
        </p>

        <p className="sr-only" aria-live="polite">
          Testimonial {activeIndex + 1} of {testimonials.length}
        </p>
      </div>
    </div>
  );
}