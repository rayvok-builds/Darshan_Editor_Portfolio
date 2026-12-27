"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScroll";

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = portfolio.navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-transparent pointer-events-none">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14 py-5 sm:py-6 flex items-center justify-between">
        {/* Left: Brand name + nav links (desktop/laptop); brand name only on mobile */}
        <div className="pointer-events-auto flex items-center gap-8 lg:gap-12">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="font-display text-sm sm:text-base font-semibold tracking-[0.16em] text-[#F0EEE9] hover:text-[#B7A58A] transition-colors uppercase whitespace-nowrap"
          >
            {portfolio.personal.shortBrand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {portfolio.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs font-display tracking-[0.2em] uppercase transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#F0EEE9]"
                      : "text-[#F0EEE9]/65 hover:text-[#F0EEE9]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Single clean CTA button on both desktop & mobile */}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] px-4 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-xs font-display font-semibold tracking-[0.04em] transition-colors duration-300 whitespace-nowrap"
        >
          Get in Touch
        </a>
      </div>
    </header>
  );
}
