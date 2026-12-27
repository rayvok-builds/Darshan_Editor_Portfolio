"use client";

import { useEffect, useRef, useState } from "react";
import { X, Play, Pause, Volume2, VolumeX, Film } from "lucide-react";
import gsap from "gsap";
import type { ProjectItem } from "@/types/portfolio";
import { prefersReducedMotion } from "@/components/animations/animationConfig";

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!project) return;

    setVideoError(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("lenis-stopped");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " " && !videoError) {
        e.preventDefault();
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    if (!prefersReducedMotion() && backdropRef.current && contentRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.96, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out" }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove("lenis-stopped");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, videoError]);

  if (!project) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || videoError) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (value: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = value;
    setCurrentTime(value);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video player`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0A]/95 backdrop-blur-md p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-6xl flex flex-col gap-4"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
          <div className="flex items-baseline gap-4 min-w-0">
            <span className="font-display text-xs tracking-[0.25em] text-[#B7A58A]">
              {project.index}
            </span>
            <h3 className="font-display text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[#F0EEE9] truncate">
              {project.title}
            </h3>
            <span className="hidden md:inline text-xs tracking-[0.2em] uppercase text-[#A3A3A3]">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="flex items-center gap-2 text-xs font-display tracking-[0.22em] text-[#F0EEE9]/80 hover:text-[#B7A58A] transition-colors cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline">CLOSE</span>
            <span className="flex items-center justify-center w-9 h-9 border border-white/15 hover:border-[#B7A58A] transition-colors">
              <X className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Video stage */}
        <div className="relative w-full aspect-video bg-[#141414] border border-white/10 overflow-hidden">
          {!videoError ? (
            <>
              <video
                ref={videoRef}
                src={project.videoSrc}
                poster={project.posterSrc}
                playsInline
                preload="metadata"
                autoPlay
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onError={() => setVideoError(true)}
                className="w-full h-full object-contain cursor-pointer bg-black"
              />

              {/* Center play indicator when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
                >
                  <span className="flex items-center justify-center w-20 h-20 rounded-full border border-[#F0EEE9]/50 bg-[#101010]/70 text-[#F0EEE9] backdrop-blur-sm">
                    <Play className="w-7 h-7 ml-1 stroke-[1.5]" />
                  </span>
                </button>
              )}
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 bg-[#161616]">
              <Film className="w-10 h-10 text-[#B7A58A]/75 stroke-[1.2] mb-5" />
              <p className="font-display text-xs tracking-[0.28em] text-[#B7A58A] uppercase">
                FILM REEL PLACEHOLDER
              </p>
              <h4 className="mt-3 font-display text-2xl sm:text-3xl text-[#F0EEE9]">
                {project.title}
              </h4>
              <p className="mt-3 max-w-md text-sm text-[#A3A3A3] leading-relaxed">
                This video slot is ready for the final cut. Place the film file at{" "}
                <code className="text-[#F0EEE9]/90 bg-white/5 px-1.5 py-0.5 text-xs">
                  public{project.videoSrc}
                </code>{" "}
                to enable instant playback.
              </p>
              <p className="mt-6 text-[11px] tracking-[0.22em] text-[#A3A3A3]/70 uppercase">
                {project.spec} · {project.timecode}
              </p>
            </div>
          )}
        </div>

        {/* Custom playback controls */}
        {!videoError && (
          <div className="flex items-center gap-4 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex items-center justify-center w-9 h-9 border border-white/15 text-[#F0EEE9] hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <span className="text-[11px] tabular-nums tracking-[0.15em] text-[#A3A3A3] w-12 shrink-0">
              {formatTime(currentTime)}
            </span>

            <div className="relative flex-1 flex items-center">
              <div className="w-full h-[2px] bg-white/15 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#B7A58A]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                aria-label="Seek video timeline"
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
              />
            </div>

            <span className="text-[11px] tabular-nums tracking-[0.15em] text-[#A3A3A3] w-12 text-right shrink-0">
              {formatTime(duration)}
            </span>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="flex items-center justify-center w-9 h-9 border border-white/15 text-[#F0EEE9] hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors cursor-pointer shrink-0"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
