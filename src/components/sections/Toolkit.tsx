"use client";

import { useRef, useState } from "react";
import { Aperture, SlidersHorizontal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/data/portfolio";
import { useGsapContext } from "@/components/animations/useGsap";

gsap.registerPlugin(ScrollTrigger);

type FilterKey = "all" | "camera-systems" | "post-production";

export function Toolkit() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterKey>("all");

  const { sectionId, eyebrow, headline, groups } = portfolio.toolkit;

  const allTools = groups.flatMap((group) =>
    group.items.map((name, idx) => ({
      name,
      groupId: group.id as FilterKey,
      groupLabel: group.label,
      index: String(idx + 1).padStart(2, "0"),
    }))
  );

  const visibleTools =
    filter === "all"
      ? allTools
      : allTools.filter((tool) => tool.groupId === filter);

  useGsapContext(
    sectionRef,
    (_ctx, reducedMotion) => {
      if (reducedMotion) return;

      // Distinct scroll-driven transition (scale + subtle vertical glide)
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { y: 40, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "top 25%",
              scrub: true,
            },
          }
        );
      }

      if (trackRef.current) {
        gsap.fromTo(
          trackRef.current,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    []
  );

  const tabs: Array<{ key: FilterKey; label: string }> = [
    { key: "all", label: "All Tools" },
    { key: "camera-systems", label: "Camera Systems" },
    { key: "post-production", label: "Post-Production" },
  ];

  const marqueeItems = allTools.map((t) => t.name);

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="Creative Toolkit"
      className="relative min-h-[100svh] w-full bg-[#0A0A0A] flex flex-col justify-center overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      <div
        ref={innerRef}
        className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        {/* Centered header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[11px] sm:text-xs font-display tracking-[0.06em] text-[#F0EEE9]/85 uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#F0EEE9] max-w-3xl">
            {headline}
          </h2>

          {/* Interactive category filter pills */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[#121212] p-1.5 border border-white/[0.06]">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-5 py-2 text-xs sm:text-[13px] font-display font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-[#F0EEE9] text-[#101010]"
                      : "text-[#A3A3A3] hover:text-[#F0EEE9]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean interactive tool cards grid — ALWAYS 100% visible on load & tab switch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {visibleTools.map((tool) => {
            const isCamera = tool.groupId === "camera-systems";
            return (
              <div
                key={`${tool.groupId}-${tool.name}`}
                className="group relative flex flex-col justify-between rounded-2xl bg-[#121212] hover:bg-[#171717] p-6 sm:p-7 min-h-[170px] border border-white/[0.06] hover:border-[#B7A58A]/40 transition-all duration-300 hover:-translate-y-1 opacity-100"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] text-[#B7A58A] group-hover:bg-[#B7A58A] group-hover:text-[#101010] transition-colors duration-300">
                    {isCamera ? (
                      <Aperture className="w-4 h-4 stroke-[1.7]" />
                    ) : (
                      <SlidersHorizontal className="w-4 h-4 stroke-[1.7]" />
                    )}
                  </span>

                  <span className="text-[11px] font-mono text-[#A3A3A3]/60 group-hover:text-[#B7A58A] transition-colors tabular-nums">
                    {tool.index}
                  </span>
                </div>

                <div className="mt-8">
                  <p className="text-[10px] font-display tracking-[0.18em] text-[#A3A3A3] uppercase">
                    {tool.groupLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F0EEE9]">
                    {tool.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle borderless infinite marquee */}
      <div
        className="mt-20 sm:mt-24 py-4 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div ref={trackRef} className="will-change-transform">
          <div className="flex whitespace-nowrap animate-marquee-slow">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center font-condensed text-4xl sm:text-6xl font-medium tracking-[0.04em] text-white/[0.06] uppercase mx-6 sm:mx-10"
              >
                {item}
                <span className="ml-12 sm:ml-20 inline-block w-1.5 h-1.5 rounded-full bg-[#B7A58A]/45" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
