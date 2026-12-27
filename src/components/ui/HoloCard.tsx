"use client";

import { useRef, useState, type ReactNode, type PointerEvent } from "react";
import { prefersReducedMotion } from "@/components/animations/animationConfig";

interface HoloCardProps {
  children?: ReactNode;
  image?: string;
  alt?: string;
  preset?: "bursts" | "foil" | "subtle";
  className?: string;
}

export function HoloCard({
  children,
  image,
  alt = "",
  preset = "bursts",
  className = "",
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    px: 50,
    py: 50,
    active: false,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const ry = (x - 0.5) * 16;
    const rx = (0.5 - y) * 16;

    setState({
      rx,
      ry,
      px: x * 100,
      py: y * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setState({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  };

  const holoGradient =
    preset === "bursts"
      ? `radial-gradient(circle at ${state.px}% ${state.py}%, rgba(255,255,255,0.45) 0%, rgba(183,165,138,0.28) 18%, rgba(142,178,234,0.24) 36%, rgba(168,118,224,0.22) 52%, transparent 72%), repeating-conic-gradient(from 0deg at ${state.px}% ${state.py}%, rgba(255,255,255,0.12) 0deg 6deg, transparent 6deg 18deg)`
      : `radial-gradient(circle at ${state.px}% ${state.py}%, rgba(255,255,255,0.35) 0%, rgba(183,165,138,0.22) 30%, transparent 65%)`;

  return (
    <div
      style={{ perspective: "1100px" }}
      className={`relative w-full h-full ${className}`}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${state.rx}deg) rotateY(${state.ry}deg) scale3d(${
            state.active ? 1.02 : 1
          }, ${state.active ? 1.02 : 1}, 1)`,
          transition: state.active
            ? "transform 110ms ease-out"
            : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden will-change-transform border border-white/12 bg-[#161616] shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
      >
        {/* Base image or custom slot */}
        {children ? (
          children
        ) : image ? (
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : null}

        {/* Holographic prismatic burst layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-color-dodge transition-opacity duration-300"
          style={{
            opacity: state.active ? 0.65 : 0,
            backgroundImage: holoGradient,
          }}
        />

        {/* Rainbow foil diagonal sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
          style={{
            opacity: state.active ? 0.28 : 0.06,
            background: `linear-gradient(${
              115 + state.ry * 2
            }deg, transparent 20%, rgba(142,178,234,0.45) 38%, rgba(242,212,140,0.45) 50%, rgba(214,158,235,0.4) 62%, transparent 80%)`,
          }}
        />

        {/* Specular pointer glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: state.active ? 0.32 : 0,
            background: `radial-gradient(circle at ${state.px}% ${state.py}%, rgba(255,255,255,0.55) 0%, transparent 45%)`,
          }}
        />

        {/* Inner rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/15"
        />
      </div>
    </div>
  );
}

export default HoloCard;
