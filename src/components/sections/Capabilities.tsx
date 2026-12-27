"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, Camera, Clapperboard, Scissors } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/data/portfolio";
import { useGsapContext } from "@/components/animations/useGsap";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  cinematography: Camera,
  editing: Scissors,
  production: Clapperboard,
};

function ServiceCard({
  index,
  title,
  description,
  meta,
  tone,
  onSelect,
}: {
  index: string;
  title: string;
  description: string;
  meta: string;
  tone: "cinematography" | "editing" | "production";
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const Icon = ICONS[tone];

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const pills = meta.split("·").map((p) => p.trim());

  return (
    <div
      ref={cardRef}
      data-cap-card
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-[#121212] p-7 sm:p-8 lg:p-9 min-h-[340px] sm:min-h-[370px] overflow-hidden border border-white/[0.06] hover:border-[#B7A58A]/45 transition-all duration-500 hover:-translate-y-1 cursor-pointer will-change-transform"
    >
      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-400"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(183,165,138,0.16), transparent 65%)`,
        }}
      />

      {/* Top row: Icon badge + large subtle index */}
      <div className="relative z-10 flex items-start justify-between">
        <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#1B1B1B] text-[#B7A58A] group-hover:bg-[#B7A58A] group-hover:text-[#101010] transition-colors duration-300">
          <Icon className="w-5 h-5 stroke-[1.6]" />
        </span>

        <span className="font-condensed text-5xl sm:text-6xl font-light leading-none text-white/[0.07] group-hover:text-[#B7A58A]/25 transition-colors duration-400 select-none">
          {index}
        </span>
      </div>

      {/* Middle content */}
      <div className="relative z-10 mt-10">
        <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.02em] text-[#F0EEE9]">
          {title}
        </h3>
        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A3A3A3] group-hover:text-[#CFCBC4] transition-colors duration-300">
          {description}
        </p>
      </div>

      {/* Bottom meta pills + subtle arrow */}
      <div className="relative z-10 mt-8 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {pills.map((pill) => (
            <span
              key={pill}
              className="rounded-full bg-white/[0.05] px-3 py-1 text-[10px] font-display tracking-[0.14em] text-[#CFCBC4] uppercase"
            >
              {pill}
            </span>
          ))}
        </div>

        <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] text-[#A3A3A3] group-hover:bg-[#B7A58A] group-hover:text-[#101010] transition-all duration-300 shrink-0">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </div>
  );
}

export function Capabilities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const { sectionId, eyebrow, headline, items } = portfolio.capabilities;

  useGsapContext(
    sectionRef,
    (_ctx, reducedMotion) => {
      if (reducedMotion) return;

      // Scroll-driven section transition (horizontal depth glide on scrub)
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { y: 48, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 95%",
              end: "top 25%",
              scrub: true,
            },
          }
        );
      }

      // Subtle card parallax drift — NEVER sets opacity: 0 on mount!
      const cards = gsap.utils.toArray<HTMLElement>("[data-cap-card]");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 36 + i * 18 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "top 30%",
              scrub: true,
            },
          }
        );
      });
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="What I Do"
      className="relative min-h-[100svh] w-full bg-[#0A0A0A] flex items-center py-20 sm:py-28 lg:py-32 overflow-x-clip"
    >
      <div
        ref={innerRef}
        className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 will-change-transform"
      >
        {/* Centered header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16 lg:mb-20">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[11px] sm:text-xs font-display tracking-[0.06em] text-[#F0EEE9]/85 uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#F0EEE9] max-w-3xl">
            {headline}
          </h2>
        </div>

        {/* 3 interactive spotlight service cards — always 100% visible */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {items.map((item) => (
            <ServiceCard
              key={item.id}
              index={item.index}
              title={item.title}
              description={item.description}
              meta={item.meta}
              tone={item.tone}
              onSelect={() => scrollTo("#contact")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
