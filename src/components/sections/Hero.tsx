"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/data/portfolio";
import { MOTION, prefersReducedMotion } from "@/components/animations/animationConfig";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const leftBlockRef = useRef<HTMLDivElement | null>(null);
  const rightBlockRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLHeadingElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [
            leftBlockRef.current,
            rightBlockRef.current,
            wordmarkRef.current,
            bgRef.current,
          ],
          { opacity: 1, y: 0, yPercent: 0, scale: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: MOTION.ease.cinematic } });

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.07, opacity: 0.45 },
          { scale: 1, opacity: 1, duration: 1.35, ease: "power3.out" },
          0
        );
      }

      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { yPercent: 28, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.0, ease: "power4.out" },
          0.18
        );
      }

      if (leftBlockRef.current) {
        tl.fromTo(
          leftBlockRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.3
        );
      }

      if (rightBlockRef.current) {
        tl.fromTo(
          rightBlockRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.4
        );
      }

      // Subtle scroll parallax on background portrait
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Subtle parallax lift on wordmark
      if (wordmarkRef.current) {
        gsap.to(wordmarkRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [ready]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollTo(href);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative h-[100svh] max-h-[100svh] min-h-[560px] w-full flex flex-col overflow-hidden bg-[#191919]"
    >
      {/* Full-bleed dark portrait background */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        aria-hidden="true"
      >
        <img
          src={portfolio.hero.bgImageSrc}
          alt={portfolio.personal.name}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_18%] sm:object-[50%_20%] lg:object-[50%_22%]"
        />

        {/* Atmospheric side & bottom gradients for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/45 via-transparent to-[#101010]/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/65 via-transparent to-[#101010]/65 hidden lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/94 via-[#101010]/40 to-transparent lg:hidden" />
      </div>

      {/* Foreground editorial layout — strictly fits inside 100svh */}
      <div className="relative z-10 w-full h-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 sm:pt-20 pb-4 sm:pb-6 lg:pb-8 flex flex-col justify-end lg:justify-between">
        {/* Top breathing space on desktop for fixed header */}
        <div className="hidden lg:block h-8 shrink-0" aria-hidden="true" />

        {/* Middle row: Left tagline block & Right bio + CTA block */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6 lg:gap-12 mb-4 sm:mb-6 lg:mb-0 lg:flex-1">
          {/* Left block: Availability pill + Role tagline */}
          <div
            ref={leftBlockRef}
            className="opacity-0 flex flex-col items-start max-w-md"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#242424]/75 backdrop-blur-md border border-white/12 px-3 py-1 sm:px-3.5 sm:py-1.5">
              <span
                className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#B7A58A] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.04em] text-[#F0EEE9]/90">
                {portfolio.hero.availabilityLabel}
              </span>
            </div>

            <p className="mt-2.5 sm:mt-4 font-display text-[clamp(1.35rem,min(4.2vw,4.5svh),2.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F0EEE9]">
              {portfolio.hero.taglineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Right block: Short intro + Pill CTA */}
          <div
            ref={rightBlockRef}
            className="opacity-0 flex flex-col items-start lg:max-w-[300px] xl:max-w-[320px]"
          >
            <p className="text-[13px] hidden md:block sm:text-[15px] leading-snug sm:leading-relaxed text-[#F0EEE9]/85 max-w-xs sm:max-w-sm">
              {portfolio.hero.description}
            </p>

            <a
              href={portfolio.hero.primaryCta.href}
              onClick={(e) => handleLink(e, portfolio.hero.primaryCta.href)}
              className="group mt-3.5 sm:mt-5 inline-flex items-center gap-3 rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] pl-1.5 pr-5 sm:pr-6 py-1 sm:py-1.5 transition-colors duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
            >
              <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F0EEE9] group-hover:bg-[#101010] text-[#101010] group-hover:text-[#F0EEE9] transition-colors duration-300 shrink-0">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
              <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.02em] whitespace-nowrap">
                {portfolio.hero.primaryCta.label}
              </span>
            </a>
          </div>
        </div>

        {/* Bottom monumental full name — fully visible inside viewport */}
        <div className="w-full shrink-0 select-none pt-2 lg:pt-3">
          <h1
            ref={wordmarkRef}
            className="opacity-0 font-display font-medium text-[#F0EEE9] text-center tracking-[-0.04em] leading-[0.95] text-6xl lg:text-[158px] whitespace-nowrap will-change-transform  "
          >
            {portfolio.hero.displayWordmark}
          </h1>
        </div>
      </div>
    </section>
  );
}
