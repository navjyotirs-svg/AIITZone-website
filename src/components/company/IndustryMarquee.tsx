"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { marqueeOrganisations } from "@/data/marquee-organisations";

export function IndustryMarquee() {
  const visibleOrgs = useMemo(() => {
    return marqueeOrganisations.filter((org) => org.displayApproved);
  }, []);

  if (visibleOrgs.length === 0) return null;

  return (
    <section
      className="industry-marquee-section border-y border-slate-200 dark:border-[#162e4a] bg-slate-50 dark:bg-[#03101f] py-12"
      aria-label="Industries and organisations shaping modern business"
    >
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Industries and organisations shaping modern business
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Recognised organisations representing the sectors, platforms and business environments relevant to the solutions we build.
        </p>
      </div>

      <div className="industry-marquee-container" aria-hidden="true">
        <div className="industry-marquee-track">
          {/* We render two identical groups for a seamless continuous loop */}
          {Array.from({ length: 2 }).map((_, groupIndex) => (
            <div className="industry-marquee-group" key={groupIndex}>
              {visibleOrgs.map((org) => {
                const isWide = org.logoClassName === "logo--wide";

                return (
                  <div
                    key={`${groupIndex}-${org.id}`}
                    className={`
                      group flex shrink-0 items-center justify-center overflow-hidden
                      px-6 py-4 sm:px-8 sm:py-5
                      h-[80px] sm:h-[90px] md:h-[100px]
                      transition-all duration-300 ease-out
                      hover:-translate-y-[2px] hover:scale-[1.03]
                    `}
                    style={{
                      width: isWide ? 'clamp(210px, 18vw, 290px)' : 'clamp(170px, 14vw, 250px)'
                    }}
                  >
                    {org.logoUsageApproved ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={org.logoLight}
                          alt={org.alt}
                          fill
                          sizes="250px"
                          className="object-contain object-center dark:hidden"
                        />
                        {org.logoDark && (
                          <Image
                            src={org.logoDark}
                            alt={org.alt}
                            fill
                            sizes="250px"
                            className="object-contain object-center hidden dark:block"
                          />
                        )}
                        {!org.logoDark && (
                          <div className="hidden dark:flex items-center justify-center bg-white/95 px-4 py-2 rounded-[6px] w-full h-full">
                            <Image
                              src={org.logoLight}
                              alt={org.alt}
                              width={160}
                              height={40}
                              className="h-[32px] sm:h-[40px] w-auto object-contain object-center"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center w-full transition-opacity duration-300 group-hover:opacity-80">
                        {/* Light mode brand color */}
                        <span
                          className="font-display font-black text-xl sm:text-2xl tracking-tighter leading-tight block dark:hidden drop-shadow-sm"
                          style={{ color: org.brandColor || '#334155' }}
                        >
                          {org.name}
                        </span>
                        {/* Dark mode brand color */}
                        <span
                          className="font-display font-black text-xl sm:text-2xl tracking-tighter leading-tight hidden dark:block drop-shadow-md"
                          style={{ color: org.brandColorDark || org.brandColor || '#94a3b8' }}
                        >
                          {org.name}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 text-center mt-8">
        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-500">
          Logos and names are shown for industry reference only and do not imply endorsement, partnership or client relationship.
        </p>
      </div>
    </section>
  );
}
