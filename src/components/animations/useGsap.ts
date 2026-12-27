"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./animationConfig";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  callback: (ctx: gsap.Context, reducedMotion: boolean) => void,
  deps: readonly unknown[] = []
): void {
  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reducedMotion = prefersReducedMotion();
    const ctx = gsap.context((self) => {
      callback(self, reducedMotion);
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
