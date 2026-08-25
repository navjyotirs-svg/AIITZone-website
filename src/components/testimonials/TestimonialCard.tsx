import { Quote, Star, MapPin } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/cn";
import Image from "next/image";

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "testimonial-card relative flex flex-col items-center text-center rounded-2xl p-8 h-full",
        "bg-white dark:bg-[#0a1324] border border-slate-200 dark:border-cyan-900/40 shadow-sm dark:shadow-[0_0_15px_rgba(0,0,0,0.3)]",
        "transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500 dark:hover:border-cyan-700",
        className
      )}
      aria-label={`Testimonial by ${testimonial.name}`}
    >
      <header className="mb-5 flex flex-col items-center">
        <div className="relative mb-4 h-[104px] w-[104px] shrink-0">
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-slate-200 dark:border-[#162e4a]">
            <Image
              src={testimonial.image || "/images/placeholder.jpg"}
              alt={testimonial.imageAlt || `Photo of ${testimonial.name}`}
              fill
              className="object-cover"
              sizes="104px"
              loading="lazy"
              decoding="async"
            />
          </div>
          {testimonial.countryCode && (
            <div className="absolute bottom-0 right-0 flex h-7 w-7 overflow-hidden items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-[#0a1324]">
              <Image
                src={`https://flagcdn.com/w40/${testimonial.countryCode.toLowerCase()}.png`}
                alt={`${testimonial.countryCode} flag`}
                width={40}
                height={40}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-wide">
          {testimonial.name}
        </h3>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          {[testimonial.role, testimonial.company].filter(Boolean).join(", ")}
        </p>
        
        {testimonial.location && (
          <p className="mt-1.5 text-[13px] text-slate-500 dark:text-slate-400 flex items-center gap-1 justify-center">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {testimonial.location}
          </p>
        )}
      </header>

      <div className="mb-5 text-[10px] font-bold tracking-widest text-cyan-700 dark:text-[#2fa6f0] uppercase border border-cyan-200 dark:border-[#1d3d5c] rounded-full px-4 py-1.5 bg-cyan-50 dark:bg-[#0e1d32]">
        {testimonial.service}
      </div>

      <div className="mb-5 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
               "h-4 w-4",
              testimonial.rating && index < testimonial.rating
                ? "fill-[#f5b800] text-[#f5b800]"
                : "fill-transparent text-slate-200 dark:text-[#1d3d5c]"
            )}
          />
        ))}
      </div>

      <blockquote className="relative flex-grow text-[14px] leading-relaxed text-slate-700 dark:text-slate-300 z-10">
        {testimonial.quote}
      </blockquote>
      
      <div className="absolute bottom-6 right-6 text-slate-100 dark:text-[#162e4a]">
        <Quote className="h-10 w-10 rotate-180" />
      </div>
    </article>
  );
}