"use client";

import { useState, useCallback, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/types/portfolio";
import { SmoothScrollProvider, useSmoothScroll } from "./layout/SmoothScroll";
import { Preloader } from "./layout/Preloader";
import { Navbar } from "./layout/Navbar";
import { CustomCursor } from "./ui/CustomCursor";
import { ProgressiveBlur } from "./ui/ProgressiveBlur";
import { VideoModal } from "./ui/VideoModal";
import { Hero } from "./sections/Hero";
import { SelectedWorks } from "./sections/SelectedWorks";
import { About } from "./sections/About";
import { Capabilities } from "./sections/Capabilities";
import { Toolkit } from "./sections/Toolkit";
import { Contact } from "./sections/Contact";

function PortfolioShell() {
  const [heroReady, setHeroReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { stop, start } = useSmoothScroll();

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      stop();
      setSelectedProject(project);
    },
    [stop]
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    start();
  }, [start]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <ProgressiveBlur />
      <CustomCursor />
      <Navbar />

      <main className="relative w-full bg-[#101010]">
        <Hero ready={heroReady} />
        <SelectedWorks onSelectProject={handleOpenProject} />
        <About />
        <Capabilities />
        <Toolkit />
        <Contact />
      </main>

      <VideoModal project={selectedProject} onClose={handleCloseProject} />
    </>
  );
}

export function PortfolioExperience() {
  return (
    <SmoothScrollProvider>
      <PortfolioShell />
    </SmoothScrollProvider>
  );
}
