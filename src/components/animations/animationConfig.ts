export const MOTION = {
  ease: {
    cinematic: "power4.out",
    editorial: "power3.out",
    smooth: "power2.inOut",
    exit: "power3.inOut",
  },
  duration: {
    fast: 0.45,
    base: 0.85,
    slow: 1.25,
    reveal: 1.05,
  },
  stagger: {
    tight: 0.05,
    base: 0.09,
    relaxed: 0.14,
  },
  scrollTrigger: {
    startDefault: "top 82%",
    startEarly: "top 90%",
    once: true,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
