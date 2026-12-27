"use client";

import {
  createContext,
  useContext,
  useCallback,
  type ReactNode,
} from "react";
import { useLenis } from "@/hooks/useLenis";

interface SmoothScrollContextValue {
  scrollTo: (target: string) => void;
  stop: () => void;
  start: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target) => {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth" });
  },
  stop: () => {},
  start: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useLenis();

  const scrollTo = useCallback(
    (target: string) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [lenisRef]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, [lenisRef]);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, [lenisRef]);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
