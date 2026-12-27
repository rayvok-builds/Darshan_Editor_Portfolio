"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { prefersReducedMotion } from "@/components/animations/animationConfig";

gsap.registerPlugin(Flip);

interface PreloaderProps {
  onComplete: () => void;
}

const APERTURE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" style="width:48%;height:48%;display:block"><circle cx="50" cy="50" r="32" fill="none" stroke="#0b0b0b" stroke-width="20"/></svg>`;

export function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      onComplete();
      return;
    }

    const preloader = preloaderRef.current;
    const preloaderBg = bgRef.current;
    const preloaderGrid = gridRef.current;
    const progressMarker = markerRef.current;

    if (!preloader || !preloaderBg || !preloaderGrid || !progressMarker) {
      setDone(true);
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Build snappy odd-dimension pixel grid (fewer tiles = faster paint)
    const isDesktop = window.innerWidth >= 1000;
    const maxTileSize = isDesktop ? 130 : 72;
    const snapToOdd = (value: number) =>
      Math.max(3, value % 2 === 0 ? value - 1 : value);

    const columnCount = snapToOdd(Math.floor(window.innerWidth / maxTileSize));
    const rowCount = snapToOdd(Math.floor(window.innerHeight / maxTileSize));
    const tileSize = Math.min(
      window.innerWidth / columnCount,
      window.innerHeight / rowCount
    );
    const totalColumns = columnCount + 2;
    const totalRows = rowCount + 2;

    preloaderGrid.innerHTML = "";
    preloaderGrid.style.width = `${totalColumns * tileSize}px`;
    preloaderGrid.style.height = `${totalRows * tileSize}px`;

    const tiles: HTMLDivElement[] = [];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < totalColumns * totalRows; i++) {
      const tile = document.createElement("div");
      tile.style.width = `${tileSize}px`;
      tile.style.height = `${tileSize}px`;
      tile.style.backgroundColor = "#0B0B0B";
      tile.style.outline = "0.5px solid #0B0B0B";
      tile.style.willChange = "transform, opacity";
      fragment.appendChild(tile);
      tiles.push(tile);
    }
    preloaderGrid.appendChild(fragment);

    const middleRow = Math.floor(totalRows / 2);
    const centerColumn = Math.floor(totalColumns / 2);
    const tileAtColumn = (column: number) =>
      tiles[middleRow * totalColumns + column];

    const firstStop = tileAtColumn(
      Math.max(0, centerColumn - (isDesktop ? 3 : 2))
    );
    const secondStop = tileAtColumn(
      Math.min(totalColumns - 1, centerColumn + (isDesktop ? 2 : 1))
    );
    const thirdStop = tileAtColumn(
      Math.min(totalColumns - 1, centerColumn + (isDesktop ? 3 : 2))
    );
    const finalStop = tileAtColumn(centerColumn);

    const markerStops = [firstStop, secondStop, thirdStop, finalStop].filter(
      Boolean
    );

    markerStops.forEach((tile) => {
      tile.style.backgroundColor = "#FFFFFF";
      tile.style.outline = "0.5px solid #FFFFFF";
    });

    const fadeInTiles = tiles.filter((tile) => !markerStops.includes(tile));

    const ctx = gsap.context(() => {
      gsap.set(fadeInTiles, { opacity: 0 });
      gsap.set(progressMarker, { width: tileSize, height: tileSize });

      const preloaderRect = preloader.getBoundingClientRect();
      const getTileOffset = (tile: HTMLDivElement) => {
        const tileRect = tile.getBoundingClientRect();
        return {
          left: tileRect.left - preloaderRect.left,
          top: tileRect.top - preloaderRect.top,
        };
      };

      progressMarker.innerHTML = `<p style="margin:0;line-height:1;">25</p>`;
      gsap.set(progressMarker, getTileOffset(firstStop));

      const moveMarkerTo = (tile: HTMLDivElement, contentHtml: string) => {
        const startState = Flip.getState(progressMarker);
        gsap.set(progressMarker, getTileOffset(tile));
        progressMarker.innerHTML = contentHtml;
        Flip.from(startState, { duration: 0.45, ease: "power2.out" });
      };

      const tl = gsap.timeline({
        delay: 0.08,
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setDone(true);
          onComplete();
        },
      });

      // Fast random fade-in of black tiles
      tl.to(
        fadeInTiles,
        {
          opacity: 1,
          duration: 0.1,
          stagger: {
            each: Math.min(0.85 / Math.max(fadeInTiles.length, 1), 0.015),
            from: "random",
          },
        },
        0
      );

      // Quick marker sequence: 25 -> 50 -> 75 -> aperture ring
      tl.add(
        () =>
          moveMarkerTo(
            secondStop,
            `<p style="margin:0;line-height:1;">50</p>`
          ),
        0.15
      );
      tl.add(
        () =>
          moveMarkerTo(
            thirdStop,
            `<p style="margin:0;line-height:1;">75</p>`
          ),
        0.55
      );
      tl.add(() => moveMarkerTo(finalStop, APERTURE_SVG), 0.92);

      tl.to(
        [firstStop, secondStop, thirdStop],
        {
          backgroundColor: "#0B0B0B",
          outlineColor: "#0B0B0B",
          duration: 0.1,
          stagger: 0.08,
        },
        0.85
      );

      tl.add(() => {
        if (preloaderBg) preloaderBg.style.display = "none";
      }, 1.05);

      const collapsingTiles = tiles.filter((tile) => tile !== finalStop);

      tl.to(
        collapsingTiles,
        {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.48,
          stagger: { each: 0.002, from: "random" },
          ease: "power3.out",
        },
        1.1
      );

      tl.to(
        [finalStop, progressMarker],
        {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.48,
          ease: "power3.out",
        },
        1.1
      );
    }, preloader);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={preloaderRef}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[120] w-full h-[100svh] overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-[#E5E5E5] z-0"
      />
      <div
        ref={gridRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-wrap z-10"
      />
      <div
        ref={markerRef}
        className="absolute top-0 left-0 z-20 flex items-center justify-center bg-[#FFFFFF] text-[#000000] font-mono font-medium text-xs sm:text-sm tracking-[0.04em] will-change-transform"
      >
        <p style={{ margin: 0, lineHeight: 1 }}>25</p>
      </div>
    </div>
  );
}
