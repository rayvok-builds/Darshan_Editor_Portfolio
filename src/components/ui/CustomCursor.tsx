"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/components/animations/animationConfig";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest("a, button, [role='button']");

      if (cursorEl?.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        gsap.to(ring, {
          scale: 2.35,
          backgroundColor: "rgba(240, 238, 233, 0.94)",
          borderColor: "rgba(240, 238, 233, 0.94)",
          duration: 0.28,
          ease: "power3.out",
        });
        gsap.to(dot, { opacity: 0, duration: 0.2 });
      } else if (interactiveEl) {
        setLabel("");
        gsap.to(ring, {
          scale: 1.45,
          backgroundColor: "rgba(183, 165, 138, 0.12)",
          borderColor: "rgba(183, 165, 138, 0.65)",
          duration: 0.25,
          ease: "power3.out",
        });
        gsap.to(dot, { opacity: 1, duration: 0.2 });
      } else {
        setLabel("");
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "rgba(240, 238, 233, 0)",
          borderColor: "rgba(240, 238, 233, 0.35)",
          duration: 0.25,
          ease: "power3.out",
        });
        gsap.to(dot, { opacity: 1, duration: 0.2 });
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [visible]);

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90] hidden lg:block"
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#B7A58A] transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-[#F0EEE9]/35 flex items-center justify-center transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {label && (
          <span className="text-[4.5px] font-display font-semibold tracking-[0.22em] text-[#101010] uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
