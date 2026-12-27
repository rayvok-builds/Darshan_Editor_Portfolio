"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/data/portfolio";
import type { ProjectItem } from "@/types/portfolio";
import { useGsapContext } from "@/components/animations/useGsap";
import { MOTION } from "@/components/animations/animationConfig";

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorksProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Desktop/laptop (>= 1024px): middle video (index 1) autoplays, 1st & 3rd paused.
  // Mobile/tablet (< 1024px): first video (index 0) autoplays, remaining paused.
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });

  const { sectionId, eyebrow, headline, description, projects } =
    portfolio.selectedWorks;

  // Set default autoplay video based on viewport breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const applyDefault = () => {
      setActiveVideoIndex(mq.matches ? 1 : 0);
    };

    applyDefault();
    mq.addEventListener("change", applyDefault);
    return () => mq.removeEventListener("change", applyDefault);
  }, []);

  // Sync actual HTMLMediaElement playback state with activeVideoIndex
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (activeVideoIndex === idx) {
        video.muted = mutedMap[idx] ?? true;
        const p = video.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            // Silently ignore autoplay restrictions if browser blocks playback
          });
        }
      } else {
        video.pause();
      }
    });
  }, [activeVideoIndex, mutedMap]);

  useGsapContext(
    sectionRef,
    (_ctx, reducedMotion) => {
      if (reducedMotion) return;

      // Distinct scroll-driven section entrance transition (gentle rise + scale)
      gsap.fromTo(
        "[data-project-grid]",
        { y: 50, scale: 0.96 },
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

      gsap.fromTo(
        "[data-work-header-wrap]",
        { y: 36 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    },
    []
  );

  const togglePlay = (idx: number) => {
    setActiveVideoIndex((current) => (current === idx ? null : idx));
  };

  const toggleMute = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setMutedMap((prev) => {
      const nextMuted = !(prev[idx] ?? true);
      const video = videoRefs.current[idx];
      if (video) {
        video.muted = nextMuted;
      }
      return { ...prev, [idx]: nextMuted };
    });
  };

  const handleOpenModal = (e: React.MouseEvent, project: ProjectItem) => {
    e.stopPropagation();
    // Pause inline videos while modal is open
    videoRefs.current.forEach((video) => video?.pause());
    onSelectProject(project);
  };

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="Selected Editing Work"
      className="relative min-h-[100svh] w-full bg-[#0A0A0A] flex flex-col justify-center py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered header matching reference */}
        <div
          data-work-header-wrap
          className="flex flex-col items-center text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <span
            data-work-header
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-[11px] sm:text-xs font-display tracking-[0.06em] text-[#F0EEE9]/85"
          >
            {eyebrow}
          </span>

          <h2
            data-work-header
            className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#F0EEE9]"
          >
            {headline}
          </h2>

          <p
            data-work-header
            className="mt-4 max-w-md sm:max-w-lg text-sm sm:text-base leading-relaxed text-[#A3A3A3]"
          >
            {description}
          </p>
        </div>

        {/* 3 tall rounded vertical video cards */}
        <div
          data-project-grid
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 lg:gap-7"
        >
          {projects.map((project, idx) => {
            const isPlaying = activeVideoIndex === idx;
            const isMuted = mutedMap[idx] ?? true;

            return (
              <article
                key={project.id}
                data-project-card
                onClick={() => togglePlay(idx)}
                data-cursor={isPlaying ? "PAUSE" : "PLAY"}
                className={`group relative w-full aspect-[9/14] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#161616] border transition-colors duration-300 cursor-pointer select-none ${
                  isPlaying
                    ? "border-[#B7A58A]/45"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                {/* Video element with poster thumbnail */}
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={project.videoSrc}
                  poster={project.posterSrc}
                  loop
                  muted={isMuted}
                  playsInline
                  preload={isPlaying ? "metadata" : "none"}
                  aria-label={`${project.title} video`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Top & bottom cinema legibility gradients */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"
                  aria-hidden="true"
                />

                {/* Top-right expand button */}
                <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-md border border-white/12 px-3 py-1 text-[10px] font-display tracking-[0.2em] text-[#F0EEE9]/90 uppercase">
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full transition-colors ${
                        isPlaying ? "bg-[#B7A58A]" : "bg-white/40"
                      }`}
                    />
                    {isPlaying ? "PLAYING" : "PAUSED"}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(e, project)}
                    aria-label={`Open ${project.title} in fullscreen player`}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[#F0EEE9] hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Center play/pause affordance */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span
                    className={`flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full border border-white/35 bg-black/45 backdrop-blur-md text-[#F0EEE9] transition-all duration-300 ${
                      isPlaying
                        ? "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
                        : "opacity-100 scale-100 group-hover:scale-105 group-hover:border-[#B7A58A]"
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    )}
                  </span>
                </div>

                {/* Bottom info & mute toggle */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-display tracking-[0.22em] text-[#B7A58A] uppercase">
                      {project.index} · {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F0EEE9] truncate">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => toggleMute(e, idx)}
                    aria-label={isMuted ? `Unmute ${project.title}` : `Mute ${project.title}`}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[#F0EEE9] hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors shrink-0 cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
