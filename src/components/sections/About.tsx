"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio, getMailtoHref, getWhatsAppHref } from "@/data/portfolio";
import { useGsapContext } from "@/components/animations/useGsap";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { CinematicFrame } from "@/components/ui/CinematicFrame";
import { HoloCard } from "@/components/ui/HoloCard";
import { EmailIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitInnerRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();

  const {
    sectionId,
    eyebrow,
    headline,
    paragraphs,
    portraitSrc,
    portraitAlt,
    portraitPlaceholderLabel,
    portraitPlaceholderSublabel,
  } = portfolio.about;

  const mailtoHref = getMailtoHref(`Project Inquiry — ${portfolio.personal.name}`);
  const whatsappHref = getWhatsAppHref(
    `Hi ${portfolio.personal.name}, I saw your portfolio and would like to connect.`
  );

  useGsapContext(
    sectionRef,
    (_ctx, reducedMotion) => {
      if (reducedMotion) return;

      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: "inset(8% 0% 0% 0%)", y: 30 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              end: "top 30%",
              scrub: true,
            },
          }
        );
      }

      if (portraitInnerRef.current && portraitWrapRef.current) {
        gsap.fromTo(
          portraitInnerRef.current,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: portraitWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        "[data-about='copy-wrap']",
        { y: 38 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
          },
        }
      );
    },
    []
  );

  const handleCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo("#contact");
  };

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="About Darshan Shetty"
      className="relative min-h-[100svh] w-full bg-[#0A0A0A] flex items-center py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left: Rounded HoloCard portrait matching reference layout */}
          <div className="md:col-span-5">
            <div
              ref={portraitWrapRef}
              className="relative w-full aspect-[4/4.4]"
            >
              <HoloCard preset="bursts">
                <div
                  ref={portraitInnerRef}
                  className="w-full h-full will-change-transform"
                >
                  <CinematicFrame
                    src={portraitSrc}
                    alt={portraitAlt}
                    tone="portrait"
                    label={portraitPlaceholderLabel}
                    sublabel={portraitPlaceholderSublabel}
                    spec="PORTRAIT · BEHIND THE LENS"
                    isPortrait
                    showViewfinder={false}
                    className="w-full object-center h-full"
                  />
                </div>
              </HoloCard>
            </div>
          </div>

          {/* Right: Heading, accent name, biography, contact icons, pill CTA */}
          <div
            data-about="copy-wrap"
            className="md:col-span-7 flex flex-col items-start"
          >
            <h2
              data-about="copy"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#F0EEE9]"
            >
              {headline}
            </h2>

            <p
              data-about="copy"
              className="mt-2.5 text-base sm:text-lg font-medium text-[#B7A58A]"
            >
              {portfolio.personal.name} · {eyebrow}
            </p>

            <div className="mt-6 space-y-5 max-w-xl">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  data-about="copy"
                  className="text-sm sm:text-[15px] lg:text-base leading-[1.7] text-[#C8C6C0]"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Direct contact brand icons */}
            <div
              data-about="copy"
              className="mt-7 flex items-center gap-3.5 text-[#C8C6C0]"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message ${portfolio.personal.name} on WhatsApp`}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={portfolio.personal.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${portfolio.personal.name} on Instagram`}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors"
              >
                <InstagramIcon className="w-[17px] h-[17px]" />
              </a>
              <a
                href={mailtoHref}
                aria-label={`Email ${portfolio.personal.name}`}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 hover:border-[#B7A58A] hover:text-[#B7A58A] transition-colors"
              >
                <EmailIcon className="w-[18px] h-[18px]" />
              </a>
            </div>

            {/* Pill CTA button */}
            <div data-about="copy" className="mt-7">
              <a
                href="#contact"
                onClick={handleCta}
                className="inline-flex items-center justify-center rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] px-7 py-3 text-xs sm:text-sm font-semibold tracking-[0.01em] transition-colors duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
