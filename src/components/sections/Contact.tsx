"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio, getMailtoHref, getWhatsAppHref } from "@/data/portfolio";
import { useGsapContext } from "@/components/animations/useGsap";
import { Heatwave } from "@/components/ui/Heatwave";
import { EmailIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const { sectionId, eyebrow, headlineLines, primaryCta } = portfolio.contact;
  const { name, email, phoneDisplay, instagramUrl } = portfolio.personal;

  const mailtoHref = getMailtoHref(`Project Inquiry — ${name}`);
  const whatsappHref = getWhatsAppHref(
    `Hi ${name}, I saw your portfolio and would like to discuss a video project.`
  );

  useGsapContext(
    sectionRef,
    (_ctx, reducedMotion) => {
      if (reducedMotion) return;

      // Scroll-driven closing reveal (gentle scale & vertical lift)
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 42, scale: 0.96 },
          {
            y: 0,
            scale: 1,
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
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label="Contact"
      className="relative min-h-[100svh] w-full bg-[#0A0A0A] flex flex-col justify-between overflow-hidden"
    >
      {/* Heatwave animated WebGL2 background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Heatwave
          colors={["#4a3a9c", "#8eb2ea", "#6e8c3c", "#d6f2ef", "#f2d48c"]}
          backgroundColor="#0a0a0a"
          source="bottom"
          spacing={1}
          spread={1}
          heat={1}
          speed={1}
          fill={0.3}
          haze={0.25}
          grain={0.18}
          opacity={0.78}
          mouseInteraction={true}
          clickWave={true}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-[#0A0A0A]/70" />
      </div>

      {/* Centered minimal closing CTA — equal weight to both headline statements */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12 pt-28 pb-14 flex flex-col items-center justify-center text-center will-change-transform"
      >
        <h2 className="font-display font-medium text-[clamp(2.4rem,6.8vw,5.8rem)] leading-[0.98] tracking-[-0.035em] text-[#F0EEE9] uppercase">
          <span className="block">{eyebrow}</span>
          <span className="block text-[#B7A58A] mt-1">
            {headlineLines.join(" ")}
          </span>
        </h2>

        {/* Primary CTA button -> opens WhatsApp directly */}
        <div className="mt-10 sm:mt-12">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F0EEE9] hover:bg-[#B7A58A] text-[#101010] px-8 py-4 text-xs sm:text-sm font-display font-semibold tracking-[0.08em] uppercase transition-colors duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.4)]"
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" />
            <span>{primaryCta.label}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Clean official brand icon row (WhatsApp, Instagram, Email) — no text clutter */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${phoneDisplay}`}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] transition-colors duration-300"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center justify-center w-12 h-12 rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] transition-colors duration-300"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>

          <a
            href={mailtoHref}
            aria-label={`Email ${email}`}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-[#B7A58A] hover:bg-[#F0EEE9] text-[#101010] transition-colors duration-300"
          >
            <EmailIcon className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Bottom footer bar placed cleanly above the edge blur */}
      <footer className="relative z-20 w-full px-5 sm:px-8 lg:px-14 pt-4 pb-12 sm:pb-14">
        <div className="mx-auto max-w-[1680px] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-[13px] text-[#F0EEE9]/85">
          <p>
            © {portfolio.personal.copyrightYear} {portfolio.personal.name}. All
            rights reserved.
          </p>
          <p className="font-medium text-[#F0EEE9]">
            {portfolio.footer.closingLine}
          </p>
        </div>
      </footer>
    </section>
  );
}
