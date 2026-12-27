"use client";

import { useState, useEffect, useRef } from "react";
import { Film, Camera } from "lucide-react";

type Tone =
  | "clinical"
  | "architectural"
  | "aviation"
  | "portrait"
  | "hero"
  | "cinematography"
  | "editing"
  | "production";

interface CinematicFrameProps {
  src?: string;
  alt: string;
  tone: Tone;
  label?: string;
  sublabel?: string;
  timecode?: string;
  spec?: string;
  aspectRatio?: string;
  className?: string;
  priority?: boolean;
  showViewfinder?: boolean;
  isPortrait?: boolean;
}

const TONE_BACKGROUNDS: Record<Tone, string> = {
  hero: "radial-gradient(ellipse 80% 65% at 62% 38%, rgba(183,165,138,0.16) 0%, rgba(28,26,23,0.92) 48%, rgba(16,16,16,1) 100%)",
  clinical:
    "radial-gradient(ellipse 75% 70% at 30% 35%, rgba(140,162,170,0.22) 0%, rgba(26,31,34,0.96) 52%, rgba(16,16,16,1) 100%)",
  architectural:
    "radial-gradient(ellipse 78% 68% at 72% 40%, rgba(183,165,138,0.24) 0%, rgba(36,30,24,0.96) 50%, rgba(16,16,16,1) 100%)",
  aviation:
    "radial-gradient(ellipse 82% 72% at 50% 28%, rgba(132,146,166,0.23) 0%, rgba(22,25,31,0.96) 54%, rgba(16,16,16,1) 100%)",
  portrait:
    "radial-gradient(ellipse 70% 80% at 50% 30%, rgba(183,165,138,0.18) 0%, rgba(32,29,26,0.96) 52%, rgba(16,16,16,1) 100%)",
  cinematography:
    "radial-gradient(ellipse 70% 70% at 40% 50%, rgba(183,165,138,0.18) 0%, rgba(25,25,25,0.96) 60%, #101010 100%)",
  editing:
    "radial-gradient(ellipse 70% 70% at 60% 45%, rgba(155,155,155,0.16) 0%, rgba(24,24,24,0.96) 60%, #101010 100%)",
  production:
    "radial-gradient(ellipse 70% 70% at 50% 60%, rgba(183,165,138,0.15) 0%, rgba(26,24,22,0.96) 60%, #101010 100%)",
};

export function CinematicFrame({
  src,
  alt,
  tone,
  label,
  sublabel,
  timecode,
  spec,
  aspectRatio,
  className = "",
  priority = false,
  showViewfinder = true,
  isPortrait = false,
}: CinematicFrameProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    src ? "loading" : "error"
  );
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!src) {
      setStatus("error");
      return;
    }
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setStatus("loaded");
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-[#191919] ${className}`}
      style={{
        aspectRatio,
        backgroundImage: TONE_BACKGROUNDS[tone],
      }}
    >
      {/* Subtle geometric cinema texture for placeholder state */}
      {status !== "loaded" && (
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {/* Architectural / frame grid lines */}
          <div className="absolute inset-0 opacity-[0.07]">
            <div className="absolute top-1/3 left-0 right-0 h-px bg-[#F0EEE9]" />
            <div className="absolute top-2/3 left-0 right-0 h-px bg-[#F0EEE9]" />
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-[#F0EEE9]" />
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-[#F0EEE9]" />
          </div>

          {/* Center atmospheric aperture rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[46%] aspect-square rounded-full border border-[#F0EEE9]/[0.06]" />
            <div className="absolute w-[30%] aspect-square rounded-full border border-[#B7A58A]/[0.14]" />
            <div className="absolute w-[14%] aspect-square rounded-full border border-[#F0EEE9]/[0.08]" />
          </div>

          {/* Soft light sweep */}
          <div
            className="absolute -inset-y-1/4 left-1/4 w-1/2 rotate-[18deg] opacity-[0.06]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #F0EEE9 50%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* Real image if available */}
      {src && status !== "error" && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Dark cinematic gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#101010]/70 via-transparent to-[#101010]/25"
        aria-hidden="true"
      />

      {/* Viewfinder corner ticks */}
      {showViewfinder && (
        <div
          className="absolute inset-4 sm:inset-6 pointer-events-none"
          aria-hidden="true"
        >
          <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#F0EEE9]/30" />
          <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#F0EEE9]/30" />
          <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#F0EEE9]/30" />
          <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#F0EEE9]/30" />
        </div>
      )}

      {/* Placeholder metadata (only shown when real asset is missing) */}
      {status !== "loaded" && (label || timecode || spec) && (
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 pointer-events-none">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F0EEE9]/55 font-display uppercase">
            <span className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B7A58A]/80" />
              {isPortrait ? "STILL FRAME" : "FILM PREVIEW"}
            </span>
            {timecode && <span className="tabular-nums">{timecode}</span>}
          </div>

          <div className="flex flex-col items-center text-center my-auto px-4">
            <div className="mb-3 text-[#B7A58A]/75">
              {isPortrait ? (
                <Camera className="w-6 h-6 stroke-[1.25]" />
              ) : (
                <Film className="w-6 h-6 stroke-[1.25]" />
              )}
            </div>
            {label && (
              <p className="font-display text-sm sm:text-base tracking-[0.26em] text-[#F0EEE9]/75 uppercase">
                {label}
              </p>
            )}
            {sublabel && (
              <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-[#A3A3A3]/75">
                {sublabel}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#A3A3A3]/60 uppercase">
            <span>{spec ?? "24FPS · CINEMA"}</span>
            <span className="hidden sm:inline">ASSET SLOT</span>
          </div>
        </div>
      )}
    </div>
  );
}
